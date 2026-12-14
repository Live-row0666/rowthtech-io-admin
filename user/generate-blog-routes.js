const https = require('https');
const fs = require('fs');
const path = require('path');

const API_URL = 'https://www.rowthtech.com/api/getAllBlogs?limit=1000&status=true';

const staticRoutes = [
  "/", "/home", "/about", "/services", "/careers", "/blog", "/portfolio",
  "/mobiledevelopment", "/e-learning-software-development-usa/", "/food",
  "/cto", "/cookies", "/privacypolicy", "/healthcare-software-development-usa/",
  "/real-estate-software-development-usa/", "/automotive", "/banking",
  "/finance", "/cost-estimation", "/redirect"
];

function fetchBlogs() {
  return new Promise((resolve, reject) => {
    https.get(API_URL, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try { resolve(JSON.parse(data)); }
        catch (e) { reject(e); }
      });
    }).on('error', reject);
  });
}

async function run() {
  let blogRoutes = [];

  try {
    const result = await fetchBlogs();
    const blogs = result.response || [];
    blogRoutes = blogs
      .filter(b => b.url && b.status !== false)
      .map(b => `/blog/${b.url}`);
    console.log(`Fetched ${blogRoutes.length} blog routes`);
  } catch (err) {
    console.warn('Could not fetch blogs, proceeding without blog routes:', err.message);
  }

  const allRoutes = [...staticRoutes, ...blogRoutes];

  const config = `module.exports = {
  routes: ${JSON.stringify(allRoutes, null, 4)},

  postProcess: (renderedRoute) => {
    renderedRoute.html = renderedRoute.html
      .replace(/data-reactroot="[^"]*"/g, '');
    return renderedRoute;
  },

  waitFor: 1000,

  options: {
    skipThirdPartyRequests: true,
    inject: false
  }
};\n`;

  fs.writeFileSync(
    path.join(__dirname, 'react-spa-prerender.config.js'),
    config,
    'utf8'
  );

  console.log(`react-spa-prerender.config.js updated with ${allRoutes.length} routes`);
}

run();
