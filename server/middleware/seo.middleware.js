const SeoBlog = require('../models/seo-blog.model');
const seoHelpers = require('../utils/seo-helpers');

/**
 * Middleware to generate SEO data for blog responses
 */
const generateSEOData = (baseUrl = process.env.BASE_URL || 'http://localhost:3000') => {
  return (req, res, next) => {
    const originalJson = res.json;

    res.json = function (data) {
      // Only process if it's a successful blog response
      if (data.status === 200 && data.data && data.data.slug) {
        const blog = data.data;

        // Add SEO metadata to response
        data.seo = {
          structuredData: seoHelpers.generateBlogStructuredData(blog, baseUrl),
          openGraph: seoHelpers.generateOpenGraphTags(blog, baseUrl),
          twitterCard: seoHelpers.generateTwitterCardTags(blog, baseUrl),

          metaTitle: seoHelpers.generateMetaTitle(blog),
          metaDescription: seoHelpers.generateMetaDescription(blog),
          breadcrumb: seoHelpers.generateBreadcrumbStructuredData(blog, baseUrl),
          seoScore: seoHelpers.calculateSEOScore(blog)
        };
      }

      return originalJson.call(this, data);
    };

    next();
  };
};

/**
 * Middleware to validate required fields only
 */
const validateSEORequirements = (req, res, next) => {
  const { title, content } = req.body;
  const errors = [];
  const isUpdate = req.method === 'PUT';

  // For new blogs (POST), require essential fields only
  if (!isUpdate) {
    if (!title) errors.push('Title is required');
    if (!content) errors.push('Content is required');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      status: 400,
      message: 'Validation failed',
      errors
    });
  }

  next();
};

/**
 * Middleware to check for duplicate slugs
 */
const checkDuplicateSlug = async (req, res, next) => {
  try {
    const { slug } = req.body;
    const { id } = req.params;

    if (slug) {
      const query = { slug };
      if (id) {
        query._id = { $ne: id }; // Exclude current blog when updating
      }

      const existingBlog = await SeoBlog.findOne(query);

      if (existingBlog) {
        return res.status(400).json({
          status: 400,
          message: 'Slug already exists. Please choose a different slug.'
        });
      }
    }

    next();
  } catch (error) {
    res.status(500).json({
      status: 500,
      message: error.message
    });
  }
};

/**
 * Middleware to auto-generate slug from title if not provided
 */
const autoGenerateSlug = (req, res, next) => {
  if (!req.body.slug && req.body.title) {
    req.body.slug = req.body.title
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .substring(0, 100); // Limit slug length
  }
  next();
};

/**
 * Middleware to set publishedAt when status changes to published
 */
const handlePublishStatus = (req, res, next) => {
  if (req.body.status === 'published' && !req.body.publishedAt) {
    req.body.publishedAt = new Date();
  }
  next();
};

/**
 * Middleware to validate scheduled publishing
 */
const validateScheduledPublishing = (req, res, next) => {
  if (req.body.status === 'scheduled' && !req.body.scheduledAt) {
    return res.status(400).json({
      status: 400,
      message: 'scheduledAt is required when status is scheduled'
    });
  }
  next();
};

module.exports = {
  generateSEOData,
  validateSEORequirements,
  checkDuplicateSlug,
  autoGenerateSlug,
  handlePublishStatus,
  validateScheduledPublishing
};