const seoBlogController = require("../controller/seo-blog.controller");
const { imagesUpload } = require("../middleware/multer");
const seoMiddleware = require("../middleware/seo.middleware");

module.exports = function Route(app) {
    // Create new SEO blog
    app.post("/api/seo-blogs", 
        imagesUpload, 
        seoMiddleware.validateSEORequirements,
        seoMiddleware.autoGenerateSlug,
        seoMiddleware.checkDuplicateSlug,
        seoMiddleware.handlePublishStatus,
        seoMiddleware.validateScheduledPublishing,
        seoBlogController.createSeoBlog
    );
    
    // Get all SEO blogs with filtering and pagination
    app.get("/api/seo-blogs", seoBlogController.getAllSeoBlogs);
    

    
    // Get SEO sitemap data
    app.get("/api/seo-blogs/sitemap", seoBlogController.getSeoSitemapData);
    
    // Get blog statistics
    app.get("/api/seo-blogs/stats", seoBlogController.getBlogStats);
    
    // Search blogs
    app.get("/api/seo-blogs/search", seoBlogController.searchSeoBlogs);
    
    // Get trending blogs
    app.get("/api/seo-blogs/trending", seoBlogController.getTrendingBlogs);
    
    // Get blog by slug (SEO-friendly URL) with SEO data
    app.get("/api/seo-blogs/slug/:slug", 
        seoMiddleware.generateSEOData(),
        seoBlogController.getSeoBlogBySlug
    );
    
    // Get blog for preview by slug (admin preview)
    app.get("/api/seo-blogs/preview/:slug", seoBlogController.getSeoBlogPreviewBySlug);
    
    // Get related blogs by slug
    app.get("/api/seo-blogs/slug/:slug/related", seoBlogController.getRelatedSeoBlogs);
    
    // Get blog analytics
    app.get("/api/seo-blogs/:id/analytics", seoBlogController.getBlogAnalytics);
    
    // Get blog by ID (for admin)
    app.get("/api/seo-blogs/:id", seoBlogController.getSeoBlogById);
    
    // Update blog
    app.put("/api/seo-blogs/:id", 
        imagesUpload,
        seoMiddleware.validateSEORequirements,
        seoMiddleware.autoGenerateSlug,
        seoMiddleware.checkDuplicateSlug,
        seoMiddleware.handlePublishStatus,
        seoMiddleware.validateScheduledPublishing,
        seoBlogController.updateSeoBlog
    );
    
    // Delete blog
    app.delete("/api/seo-blogs/:id", seoBlogController.deleteSeoBlog);
    

};