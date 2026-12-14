// SEO Helper Functions

/**
 * Generate structured data (JSON-LD) for blog posts
 */
const generateBlogStructuredData = (blog, baseUrl = '') => {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": blog.title,
    "description": blog.excerpt,
    "image": blog.coverImage?.url ? `${baseUrl}${blog.coverImage.url}` : undefined,
    "author": {
      "@type": "Person",
      "name": blog.author?.name || "Anonymous"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Your Company Name", // Replace with your company name
      "logo": {
        "@type": "ImageObject",
        "url": `${baseUrl}/logo.png` // Replace with your logo URL
      }
    },
    "datePublished": blog.publishedAt?.toISOString(),
    "dateModified": blog.updatedAt?.toISOString(),
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `${baseUrl}/blog/${blog.slug}`
    },
    "wordCount": blog.content?.split(/\s+/).length || 0,

    "keywords": blog.tags?.join(', '),
    "articleSection": blog.category?.name,
    "url": `${baseUrl}/blog/${blog.slug}`
  };
};

/**
 * Generate Open Graph meta tags
 */
const generateOpenGraphTags = (blog, baseUrl = '') => {
  return {
    'og:type': 'article',
    'og:title': blog.seoMetadata?.ogTitle || blog.title,
    'og:description': blog.seoMetadata?.ogDescription || blog.excerpt,
    'og:image': blog.coverImage?.url ? `${baseUrl}${blog.coverImage.url}` : undefined,
    'og:url': `${baseUrl}/blog/${blog.slug}`,
    'og:site_name': 'Your Site Name', // Replace with your site name
    'article:published_time': blog.publishedAt?.toISOString(),
    'article:modified_time': blog.updatedAt?.toISOString(),
    'article:author': blog.author?.name,
    'article:section': blog.category?.name,
    'article:tag': blog.tags?.join(',')
  };
};

/**
 * Generate Twitter Card meta tags
 */
const generateTwitterCardTags = (blog, baseUrl = '') => {
  return {
    'twitter:card': blog.seoMetadata?.twitterCard || 'summary_large_image',
    'twitter:title': blog.seoMetadata?.ogTitle || blog.title,
    'twitter:description': blog.seoMetadata?.ogDescription || blog.excerpt,
    'twitter:image': blog.coverImage?.url ? `${baseUrl}${blog.coverImage.url}` : undefined,
    'twitter:site': '@yourhandle', // Replace with your Twitter handle
    'twitter:creator': '@yourhandle' // Replace with author's Twitter handle
  };
};



/**
 * Generate meta description with optimal length
 */
const generateMetaDescription = (blog) => {
  const description = blog.seoMetadata?.metaDescription || blog.excerpt;
  if (!description) return '';
  return description.length > 160 ? description.substring(0, 157) + '...' : description;
};

/**
 * Generate meta title with optimal length
 */
const generateMetaTitle = (blog) => {
  const title = blog.seoMetadata?.metaTitle || blog.title;
  if (!title) return '';
  return title.length > 60 ? title.substring(0, 57) + '...' : title;
};

/**
 * Generate breadcrumb structured data
 */
const generateBreadcrumbStructuredData = (blog, baseUrl = '') => {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": baseUrl
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Blog",
        "item": `${baseUrl}/blog`
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": blog.category?.name || "Uncategorized",
        "item": `${baseUrl}/blog/category/${blog.category?.slug || 'uncategorized'}`
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": blog.title,
        "item": `${baseUrl}/blog/${blog.slug}`
      }
    ]
  };
};

/**
 * Generate sitemap entry for a blog post
 */
const generateSitemapEntry = (blog, baseUrl = '') => {
  return {
    url: `${baseUrl}/blog/${blog.slug}`,
    lastmod: blog.updatedAt?.toISOString().split('T')[0],
    changefreq: 'weekly',

    images: blog.coverImage?.url ? [{
      url: `${baseUrl}${blog.coverImage.url}`,
      caption: blog.coverImage.caption || blog.title,
      title: blog.coverImage.altText || blog.title
    }] : []
  };
};

/**
 * Calculate SEO score based on various factors
 */
const calculateSEOScore = (blog) => {
  let score = 0;
  const checks = [];

  // Title length check (30-60 characters is optimal)
  if (blog.title && blog.title.length >= 30 && blog.title.length <= 60) {
    score += 10;
    checks.push({ type: 'title_length', status: 'good', message: 'Title length is optimal' });
  } else {
    checks.push({ type: 'title_length', status: 'warning', message: 'Title should be 30-60 characters' });
  }

  // Meta description check (120-160 characters is optimal)
  const metaDesc = blog.seoMetadata?.metaDescription || blog.excerpt;
  if (metaDesc && metaDesc.length >= 120 && metaDesc.length <= 160) {
    score += 10;
    checks.push({ type: 'meta_description', status: 'good', message: 'Meta description length is optimal' });
  } else {
    checks.push({ type: 'meta_description', status: 'warning', message: 'Meta description should be 120-160 characters' });
  }

  // Focus keyword check
  if (blog.seoMetadata?.focusKeyword) {
    score += 10;
    checks.push({ type: 'focus_keyword', status: 'good', message: 'Focus keyword is set' });
  } else {
    checks.push({ type: 'focus_keyword', status: 'warning', message: 'Focus keyword should be set' });
  }

  // Cover image check
  if (blog.coverImage?.url && blog.coverImage?.altText) {
    score += 10;
    checks.push({ type: 'cover_image', status: 'good', message: 'Cover image with alt text is present' });
  } else {
    checks.push({ type: 'cover_image', status: 'warning', message: 'Cover image with alt text is recommended' });
  }

  // Content length check (minimum 300 words)
  const wordCount = blog.content ? blog.content.split(/\s+/).length : 0;
  if (wordCount >= 300) {
    score += 15;
    checks.push({ type: 'content_length', status: 'good', message: `Content has ${wordCount} words` });
  } else {
    checks.push({ type: 'content_length', status: 'warning', message: 'Content should have at least 300 words' });
  }

  // Tags check
  if (blog.tags && blog.tags.length > 0 && blog.tags.length <= 5) {
    score += 10;
    checks.push({ type: 'tags', status: 'good', message: 'Appropriate number of tags' });
  } else {
    checks.push({ type: 'tags', status: 'warning', message: 'Use 1-5 relevant tags' });
  }

  // Category check
  if (blog.category) {
    score += 5;
    checks.push({ type: 'category', status: 'good', message: 'Category is assigned' });
  } else {
    checks.push({ type: 'category', status: 'warning', message: 'Category should be assigned' });
  }

  // Excerpt check
  if (blog.excerpt && blog.excerpt.length >= 50 && blog.excerpt.length <= 160) {
    score += 10;
    checks.push({ type: 'excerpt', status: 'good', message: 'Excerpt length is optimal' });
  } else {
    checks.push({ type: 'excerpt', status: 'warning', message: 'Excerpt should be 50-160 characters' });
  }

  // Slug check
  if (blog.slug && blog.slug.length <= 60 && /^[a-z0-9-]+$/.test(blog.slug)) {
    score += 10;
    checks.push({ type: 'slug', status: 'good', message: 'Slug is SEO-friendly' });
  } else {
    checks.push({ type: 'slug', status: 'warning', message: 'Slug should be short and SEO-friendly' });
  }



  return {
    score: Math.min(score, 100),
    checks,
    grade: score >= 80 ? 'A' : score >= 60 ? 'B' : score >= 40 ? 'C' : 'D'
  };
};

module.exports = {
  generateBlogStructuredData,
  generateOpenGraphTags,
  generateTwitterCardTags,

  generateMetaDescription,
  generateMetaTitle,
  generateBreadcrumbStructuredData,
  generateSitemapEntry,
  calculateSEOScore
};