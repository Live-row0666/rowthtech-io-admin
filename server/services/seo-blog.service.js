const SeoBlog = require('../models/seo-blog.model');
const seoHelpers = require('../utils/seo-helpers');

class SeoBlogService {
  /**
   * Get blog analytics data
   */
  static async getBlogAnalytics(blogId) {
    try {
      const blog = await SeoBlog.findById(blogId);
      if (!blog) throw new Error('Blog not found');

      return {

        seoScore: seoHelpers.calculateSEOScore(blog),
        publishedAt: blog.publishedAt,
        lastUpdated: blog.updatedAt
      };
    } catch (error) {
      throw error;
    }
  }

  /**
   * Get trending blogs based on views and likes
   */
  static async getTrendingBlogs(limit = 10, timeframe = 30) {
    try {
      const dateThreshold = new Date();
      dateThreshold.setDate(dateThreshold.getDate() - timeframe);

      const blogs = await SeoBlog.aggregate([
        {
          $match: {
            status: 'published',
            publishedAt: { $gte: dateThreshold }
          }
        },
        {
          $addFields: {
            trendingScore: {
              $add: [
                '$viewCount',

              ]
            }
          }
        },
        {
          $sort: { trendingScore: -1 }
        },
        {
          $limit: limit
        },
        {
          $lookup: {
            from: 'users',
            localField: 'author',
            foreignField: '_id',
            as: 'author',
            pipeline: [{ $project: { name: 1, email: 1 } }]
          }
        },
        {
          $lookup: {
            from: 'categories',
            localField: 'category',
            foreignField: '_id',
            as: 'category',
            pipeline: [{ $project: { name: 1, slug: 1 } }]
          }
        },
        {
          $unwind: { path: '$author', preserveNullAndEmptyArrays: true }
        },
        {
          $unwind: { path: '$category', preserveNullAndEmptyArrays: true }
        }
      ]);

      return blogs;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Search blogs with advanced filtering
   */
  static async searchBlogs(searchQuery, filters = {}) {
    try {
      const {
        category,
        tags,
        author,
        dateFrom,
        dateTo,

        sortBy = 'relevance',
        page = 1,
        limit = 10
      } = filters;

      const skip = (page - 1) * limit;
      let pipeline = [];

      // Text search stage
      if (searchQuery) {
        pipeline.push({
          $match: {
            $text: { $search: searchQuery }
          }
        });
        pipeline.push({
          $addFields: {
            score: { $meta: 'textScore' }
          }
        });
      }

      // Base filters
      const matchConditions = {
        status: 'published'
      };

      if (category) matchConditions.category = category;
      if (tags && tags.length > 0) matchConditions.tags = { $in: tags };
      if (author) matchConditions.author = author;
      if (dateFrom || dateTo) {
        matchConditions.publishedAt = {};
        if (dateFrom) matchConditions.publishedAt.$gte = new Date(dateFrom);
        if (dateTo) matchConditions.publishedAt.$lte = new Date(dateTo);
      }


      pipeline.push({ $match: matchConditions });

      // Populate references
      pipeline.push(
        {
          $lookup: {
            from: 'users',
            localField: 'author',
            foreignField: '_id',
            as: 'author',
            pipeline: [{ $project: { name: 1, email: 1 } }]
          }
        },
        {
          $lookup: {
            from: 'categories',
            localField: 'category',
            foreignField: '_id',
            as: 'category',
            pipeline: [{ $project: { name: 1, slug: 1 } }]
          }
        },
        {
          $unwind: { path: '$author', preserveNullAndEmptyArrays: true }
        },
        {
          $unwind: { path: '$category', preserveNullAndEmptyArrays: true }
        }
      );

      // Sorting
      let sortStage = {};
      switch (sortBy) {
        case 'relevance':
          if (searchQuery) {
            sortStage = { score: { $meta: 'textScore' } };
          } else {
            sortStage = { publishedAt: -1 };
          }
          break;
        case 'date':
          sortStage = { publishedAt: -1 };
          break;
        case 'views':
          sortStage = { viewCount: -1 };
          break;

        default:
          sortStage = { publishedAt: -1 };
      }

      pipeline.push({ $sort: sortStage });

      // Count total for pagination
      const countPipeline = [...pipeline, { $count: 'total' }];
      const totalResult = await SeoBlog.aggregate(countPipeline);
      const total = totalResult[0]?.total || 0;

      // Add pagination
      pipeline.push({ $skip: skip }, { $limit: limit });

      const blogs = await SeoBlog.aggregate(pipeline);

      return {
        blogs,
        pagination: {
          total,
          page,
          limit,
          totalPages: Math.ceil(total / limit),
          hasNext: page * limit < total,
          hasPrev: page > 1
        }
      };
    } catch (error) {
      throw error;
    }
  }

  /**
   * Generate XML sitemap for blogs
   */
  static async generateSitemap(baseUrl = '') {
    try {
      const blogs = await SeoBlog.find({ status: 'published' })

        .sort({ publishedAt: -1 });

      const sitemapEntries = blogs.map(blog => 
        seoHelpers.generateSitemapEntry(blog, baseUrl)
      );

      return sitemapEntries;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Get blog statistics
   */
  static async getBlogStatistics() {
    try {
      const stats = await SeoBlog.aggregate([
        {
          $group: {
            _id: null,
            totalBlogs: { $sum: 1 },
            publishedBlogs: {
              $sum: { $cond: [{ $eq: ['$status', 'published'] }, 1, 0] }
            },
            draftBlogs: {
              $sum: { $cond: [{ $eq: ['$status', 'draft'] }, 1, 0] }
            },
            featuredBlogs: {
              $sum: { $cond: ['$featured', 1, 0] }
            },
            totalViews: { $sum: '$viewCount' },

          }
        }
      ]);

      const categoryStats = await SeoBlog.aggregate([
        { $match: { status: 'published' } },
        {
          $lookup: {
            from: 'categories',
            localField: 'category',
            foreignField: '_id',
            as: 'categoryInfo'
          }
        },
        { $unwind: '$categoryInfo' },
        {
          $group: {
            _id: '$category',
            name: { $first: '$categoryInfo.name' },
            count: { $sum: 1 },
            totalViews: { $sum: '$viewCount' }
          }
        },
        { $sort: { count: -1 } }
      ]);

      const tagStats = await SeoBlog.aggregate([
        { $match: { status: 'published' } },
        { $unwind: '$tags' },
        {
          $group: {
            _id: '$tags',
            count: { $sum: 1 }
          }
        },
        { $sort: { count: -1 } },
        { $limit: 20 }
      ]);

      return {
        overview: stats[0] || {},
        categories: categoryStats,
        popularTags: tagStats
      };
    } catch (error) {
      throw error;
    }
  }

  /**
   * Auto-suggest related posts based on content similarity
   */
  static async suggestRelatedPosts(blogId, limit = 5) {
    try {
      const blog = await SeoBlog.findById(blogId).select('category tags title content');
      if (!blog) throw new Error('Blog not found');

      // Find related posts based on category and tags
      const relatedPosts = await SeoBlog.find({
        _id: { $ne: blogId },
        status: 'published',
        $or: [
          { category: blog.category },
          { tags: { $in: blog.tags } }
        ]
      })

      .populate('category', 'name slug')
      .sort({ publishedAt: -1 })
      .limit(limit * 2); // Get more to filter better matches

      // Score posts based on similarity
      const scoredPosts = relatedPosts.map(post => {
        let score = 0;
        
        // Category match
        if (post.category && post.category._id.equals(blog.category)) {
          score += 3;
        }
        
        // Tag matches
        const commonTags = post.tags.filter(tag => blog.tags.includes(tag));
        score += commonTags.length * 2;
        
        return { ...post.toObject(), similarityScore: score };
      });

      // Sort by similarity score and return top results
      return scoredPosts
        .sort((a, b) => b.similarityScore - a.similarityScore)
        .slice(0, limit);
    } catch (error) {
      throw error;
    }
  }

  /**
   * Bulk update blog SEO metadata
   */
  static async bulkUpdateSEO(blogIds, seoData) {
    try {
      const result = await SeoBlog.updateMany(
        { _id: { $in: blogIds } },
        { $set: { seoMetadata: seoData } }
      );

      return result;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = SeoBlogService;