module.exports = {
  // Configuration for react-spa-prerender
  routes: [
    "/",
    "/home",
    "/about",
    "/services",
    "/careers",
    "/blog",
    "/portfolio",
    "/mobiledevelopment",
    "/e-learning-software-development-usa/",
    "/food",
    "/cto",
    "/cookies",
    "/privacypolicy",
    "/healthcare-software-development-usa/",
    "/real-estate-software-development-usa/",
    "/automotive",
    "/banking",
    "/finance",
    "/cost-estimation",
    "/redirect"
  ],
  
  // Post-process rendered HTML - keep helmet tags intact
  postProcess: (renderedRoute) => {
    renderedRoute.html = renderedRoute.html
      .replace(/data-reactroot="[^"]*"/g, '');
    return renderedRoute;
  },
  
  // Wait for dynamic content to load
  waitFor: 1000,
  
  // Additional options
  options: {
    // Prevent duplicate rendering
    skipThirdPartyRequests: true,
    // Ensure proper hydration
    inject: false
  }
};
