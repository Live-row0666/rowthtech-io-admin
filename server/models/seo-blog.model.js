const mongoose = require('mongoose');

const seoBlogSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    index: true
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    index: true,
    validate: {
      validator: function (v) {
        return /^[a-z0-9-]+$/.test(v);
      },
      message: 'Slug can only contain lowercase letters, numbers, and hyphens'
    }
  },
  content: {
    type: String,
    required: true
  },
  excerpt: {
    type: String
  },
  coverImage: {
    url: String,
    altText: String,
    caption: String,
    width: Number,
    height: Number
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Author',
    required: true,
    index: true
  },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    index: true
  },
  tags: [{
    type: String,
    lowercase: true,
    trim: true
  }],
  status: {
    type: String,
    enum: ['draft', 'published', 'archived', 'scheduled'],
    default: 'draft',
    index: true
  },
  publishedAt: {
    type: Date,
    index: true
  },
  scheduledAt: Date,

  seoMetadata: {
    metaTitle: {
      type: String,
      // maxLength: 60
    },
    metaDescription: {
      type: String,
      // maxLength: 160
    },
    keywords: [String],
    ogImage: String,
    ogTitle: String,
    ogDescription: String,
    twitterCard: {
      type: String,
      enum: ['summary', 'summary_large_image'],
      default: 'summary_large_image'
    },

    focusKeyword: String,
    schema: {
      type: Object,
      default: {}
    }
  },



  relatedPosts: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'SeoBlog'
  }],
  language: {
    type: String,
    default: 'en',
    index: true
  },

}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes for performance
seoBlogSchema.index({ status: 1, publishedAt: -1 });
seoBlogSchema.index({ category: 1, status: 1 });
seoBlogSchema.index({ tags: 1, status: 1 });

seoBlogSchema.index({ '$**': 'text' }); // Text search index

// Create slug from title before saving
seoBlogSchema.pre('save', function (next) {
  if (this.isModified('title') && !this.slug) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }
  next();
});



// Set publishedAt when status changes to published
seoBlogSchema.pre('save', function (next) {
  if (this.isModified('status') && this.status === 'published' && !this.publishedAt) {
    this.publishedAt = new Date();
  }
  next();
});

// Auto-generate SEO metadata if not provided
seoBlogSchema.pre('save', function (next) {
  if (!this.seoMetadata.metaTitle) {
    this.seoMetadata.metaTitle = this.title.substring(0, 60);
  }
  if (!this.seoMetadata.metaDescription && this.excerpt) {
    this.seoMetadata.metaDescription = this.excerpt.substring(0, 160);
  }
  if (!this.seoMetadata.ogTitle) {
    this.seoMetadata.ogTitle = this.title;
  }
  if (!this.seoMetadata.ogDescription && this.excerpt) {
    this.seoMetadata.ogDescription = this.excerpt.substring(0, 160);
  }
  next();
});



// Virtual for full URL
seoBlogSchema.virtual('fullUrl').get(function () {
  return `/blog/${this.slug}`;
});

// Static method to find published blogs
seoBlogSchema.statics.findPublished = function (filter = {}) {
  return this.find({
    ...filter,
    status: 'published',
    publishedAt: { $lte: new Date() }
  });
};



const SeoBlog = mongoose.model('SeoBlog', seoBlogSchema);
module.exports = SeoBlog;