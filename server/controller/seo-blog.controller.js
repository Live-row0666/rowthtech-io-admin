const SeoBlog = require("../models/seo-blog.model");
const s3upload = require("./s3.upload.controller");

// Create Blog
// Create Blog
const createSeoBlog = async (req, res) => {
  try {
    let coverImageData = null;

    if (req.files?.['coverImage']) {
      const file = req.files['coverImage'][0];
      const coverImageUrl = await s3upload.uploadS3(file);

      // ✅ Use dimensions from frontend (already sent)
      const width = req.body.coverImageWidth ? parseInt(req.body.coverImageWidth) : null;
      const height = req.body.coverImageHeight ? parseInt(req.body.coverImageHeight) : null;

      // ✅ If frontend didn't send dimensions, use sharp
      let finalWidth = width;
      let finalHeight = height;

      if (!width || !height) {
        try {
          const dimensions = await getImageDimensions(file);
          finalWidth = dimensions.width;
          finalHeight = dimensions.height;
        } catch (err) {
          console.error("Could not get image dimensions:", err);
          finalWidth = 0;
          finalHeight = 0;
        }
      }

      coverImageData = {
        url: coverImageUrl,
        altText: req.body.coverImageAlt || req.body.title,
        caption: req.body.coverImageCaption || '',
        width: finalWidth,
        height: finalHeight
      };
    }

    // Parse JSON fields
    const seoMetadata = req.body.seoMetadata ? JSON.parse(req.body.seoMetadata) : {};
    const tags = req.body.tags ? JSON.parse(req.body.tags) : [];

    console.log("📥 Backend Received - Content field:", req.body.content);

    const blogData = {
      ...req.body,
      seoMetadata,
      tags,
      excerpt: req.body.excerpt?.trim() || undefined,
      coverImage: coverImageData
    };

    // Remove coverImageWidth and coverImageHeight from blogData (they are not in schema)
    delete blogData.coverImageWidth;
    delete blogData.coverImageHeight;

    const blog = await SeoBlog.create(blogData);
    await blog.populate('author category');

    console.log("💾 Saved to DB - Content field:", blog.content);

    res.status(201).json({
      status: 201,
      message: "Blog created successfully",
      data: blog
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        status: 400,
        message: "Slug already exists"
      });
    }
    res.status(500).json({
      status: 500,
      message: error.message
    });
    console.log(error.message)
  }
};

// Get All Blogs with SEO optimization
const getAllSeoBlogs = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      status = 'published',
      category,
      tags,

      search,
      sortBy = 'publishedAt',
      sortOrder = 'desc'
    } = req.query;

    const skip = (page - 1) * Number(limit);
    const query = {};

    // Build query
    if (status) query.status = status;
    if (category) query.category = category;
    if (tags) query.tags = { $in: tags.split(',') };

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { excerpt: { $regex: search, $options: 'i' } },
        { tags: { $regex: search, $options: 'i' } }
      ];
    }

    // For published blogs, only show those with publishedAt <= now
    if (status === 'published') {
      query.publishedAt = { $lte: new Date() };
    }

    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;

    const blogs = await SeoBlog.find(query)
      .populate('author', 'name description image linkedin')
      .populate('category', 'name slug')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .lean();

    const totalItems = await SeoBlog.countDocuments(query);

    res.status(200).json({
      status: 200,
      data: blogs,
      pagination: {
        totalItems,
        totalPages: Math.ceil(totalItems / Number(limit)),
        currentPage: Number(page),
        hasNext: page * limit < totalItems,
        hasPrev: page > 1
      }
    });
  } catch (error) {
    res.status(500).json({
      status: 500,
      message: error.message
    });
  }
};

// Get Blog by Slug (SEO-friendly)
const getSeoBlogBySlug = async (req, res) => {
  try {
    const { slug } = req.params;

    const blog = await SeoBlog.findOne({ slug, status: 'published' })
      .populate('author', 'name description image linkedin')
      .populate('category', 'name slug')
      .populate('relatedPosts', 'title slug excerpt coverImage publishedAt');

    if (!blog) {
      return res.status(404).json({
        status: 404,
        message: "Blog not found"
      });
    }

    // Increment view count
    await SeoBlog.findByIdAndUpdate(blog._id, { $inc: { viewCount: 1 } });

    res.status(200).json({
      status: 200,
      data: blog
    });
  } catch (error) {
    res.status(500).json({
      status: 500,
      message: error.message
    });
  }
};

// Get Blog by ID
const getSeoBlogById = async (req, res) => {
  try {
    const blog = await SeoBlog.findById(req.params.id)
      .populate('author', 'name description image linkedin')
      .populate('category', 'name slug');

    if (!blog) {
      return res.status(404).json({
        status: 404,
        message: "Blog not found"
      });
    }

    res.status(200).json({
      status: 200,
      data: blog
    });
  } catch (error) {
    res.status(500).json({
      status: 500,
      message: error.message
    });
  }
};

// Get Blog for Preview by Slug (with trimming)
const getSeoBlogPreviewBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const trimmedSlug = slug.trim();

    const blog = await SeoBlog.findOne({ slug: trimmedSlug })
      .populate('author', 'name description image linkedin')
      .populate('category', 'name slug');

    if (!blog) {
      return res.status(404).json({
        status: 404,
        message: "Blog not found"
      });
    }

    res.status(200).json({
      status: 200,
      data: blog
    });
  } catch (error) {
    res.status(500).json({
      status: 500,
      message: error.message
    });
  }
};

// Update Blog
// Update Blog
const updateSeoBlog = async (req, res) => {
  try {
    const { id } = req.params;

    // Parse JSON fields safely
    let updateData = { ...req.body };

    console.log("📥 Backend Received (UPDATE) - Content field:", req.body.content);

    if (req.body.seoMetadata && typeof req.body.seoMetadata === 'string') {
      try {
        updateData.seoMetadata = JSON.parse(req.body.seoMetadata);
      } catch (e) {
        return res.status(400).json({
          status: 400,
          message: "Invalid seoMetadata JSON format"
        });
      }
    }

    if (req.body.tags && typeof req.body.tags === 'string') {
      try {
        updateData.tags = JSON.parse(req.body.tags);
      } catch (e) {
        return res.status(400).json({
          status: 400,
          message: "Invalid tags JSON format"
        });
      }
    }

    // Handle cover image upload
    if (req.files?.['coverImage']) {
      const file = req.files['coverImage'][0];
      const coverImageUrl = await s3upload.uploadS3(file);

      // ✅ Use dimensions from frontend or calculate
      const width = req.body.coverImageWidth ? parseInt(req.body.coverImageWidth) : null;
      const height = req.body.coverImageHeight ? parseInt(req.body.coverImageHeight) : null;

      let finalWidth = width;
      let finalHeight = height;

      if (!width || !height) {
        try {
          const dimensions = await getImageDimensions(file);
          finalWidth = dimensions.width;
          finalHeight = dimensions.height;
        } catch (err) {
          console.error("Could not get image dimensions:", err);
          finalWidth = 0;
          finalHeight = 0;
        }
      }

      updateData.coverImage = {
        url: coverImageUrl,
        altText: req.body.coverImageAlt || updateData.title,
        caption: req.body.coverImageCaption || '',
        width: finalWidth,
        height: finalHeight
      };
    }

    // ✅ Remove coverImageWidth and coverImageHeight from updateData
    delete updateData.coverImageWidth;
    delete updateData.coverImageHeight;

    const blog = await SeoBlog.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: false
    }).populate('author category');

    if (!blog) {
      return res.status(404).json({
        status: 404,
        message: "Blog not found"
      });
    }

    console.log("💾 Saved to DB (UPDATE) - Content field:", blog.content);

    res.status(200).json({
      status: 200,
      message: "Blog updated successfully",
      data: blog
    });
  } catch (error) {
    console.error('Update blog error:', error);
    if (error.code === 11000) {
      return res.status(400).json({
        status: 400,
        message: "Slug already exists"
      });
    }
    res.status(500).json({
      status: 500,
      message: error.message
    });
  }
};

// Delete Blog
const deleteSeoBlog = async (req, res) => {
  try {
    const blog = await SeoBlog.findByIdAndDelete(req.params.id);

    if (!blog) {
      return res.status(404).json({
        status: 404,
        message: "Blog not found"
      });
    }

    res.status(200).json({
      status: 200,
      message: "Blog deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      status: 500,
      message: error.message
    });
  }
};



// Get Related Blogs
const getRelatedSeoBlogs = async (req, res) => {
  try {
    const { slug } = req.params;
    const { limit = 3 } = req.query;

    const currentBlog = await SeoBlog.findOne({ slug }).select('category tags');
    if (!currentBlog) {
      return res.status(404).json({
        status: 404,
        message: "Blog not found"
      });
    }

    const relatedBlogs = await SeoBlog.find({
      _id: { $ne: currentBlog._id },
      status: 'published',
      $or: [
        { category: currentBlog.category },
        { tags: { $in: currentBlog.tags } }
      ]
    })
      .populate('author', 'name description image linkedin')
      .populate('category', 'name slug')

      .sort({ publishedAt: -1 })
      .limit(Number(limit));

    res.status(200).json({
      status: 200,
      data: relatedBlogs
    });
  } catch (error) {
    res.status(500).json({
      status: 500,
      message: error.message
    });
  }
};



// Get SEO Sitemap Data
const getSeoSitemapData = async (req, res) => {
  try {
    const blogs = await SeoBlog.find({ status: 'published' })

      .sort({ publishedAt: -1 });

    const sitemapData = blogs.map(blog => ({
      url: `/blog/${blog.slug}`,
      lastmod: blog.updatedAt.toISOString(),
      changefreq: 'weekly',

    }));

    res.status(200).json({
      status: 200,
      data: sitemapData
    });
  } catch (error) {
    res.status(500).json({
      status: 500,
      message: error.message
    });
  }
};

// Get Blog Analytics
const getBlogAnalytics = async (req, res) => {
  try {
    const { id } = req.params;
    const SeoBlogService = require('../services/seo-blog.service');

    const analytics = await SeoBlogService.getBlogAnalytics(id);

    res.status(200).json({
      status: 200,
      data: analytics
    });
  } catch (error) {
    res.status(500).json({
      status: 500,
      message: error.message
    });
  }
};

// Search Blogs
const searchSeoBlogs = async (req, res) => {
  try {
    const { q: searchQuery, ...filters } = req.query;
    const SeoBlogService = require('../services/seo-blog.service');

    const result = await SeoBlogService.searchBlogs(searchQuery, filters);

    res.status(200).json({
      status: 200,
      data: result.blogs,
      pagination: result.pagination
    });
  } catch (error) {
    res.status(500).json({
      status: 500,
      message: error.message
    });
  }
};

// Get Trending Blogs
const getTrendingBlogs = async (req, res) => {
  try {
    const { limit = 10, timeframe = 30 } = req.query;
    const SeoBlogService = require('../services/seo-blog.service');

    const blogs = await SeoBlogService.getTrendingBlogs(Number(limit), Number(timeframe));

    res.status(200).json({
      status: 200,
      data: blogs
    });
  } catch (error) {
    res.status(500).json({
      status: 500,
      message: error.message
    });
  }
};

// Get Blog Statistics
const getBlogStats = async (req, res) => {
  try {
    const SeoBlogService = require('../services/seo-blog.service');

    const stats = await SeoBlogService.getBlogStatistics();

    res.status(200).json({
      status: 200,
      data: stats
    });
  } catch (error) {
    res.status(500).json({
      status: 500,
      message: error.message
    });
  }
};

module.exports = {
  createSeoBlog,
  getAllSeoBlogs,
  getSeoBlogBySlug,
  getSeoBlogById,
  getSeoBlogPreviewBySlug,
  updateSeoBlog,
  deleteSeoBlog,
  getRelatedSeoBlogs,

  getSeoSitemapData,
  getBlogAnalytics,
  searchSeoBlogs,
  getTrendingBlogs,
  getBlogStats
};