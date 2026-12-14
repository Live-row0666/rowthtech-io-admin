const https = require('https');
const fs = require('fs');
const path = require('path');

const API_URL = 'https://www.rowthtech.com/api/seo-blogs?limit=1000&status=published';
const buildDir = path.join(__dirname, 'build');
const indexPath = path.join(buildDir, 'index.html');
const ogImage = 'https://www.rowthtech.com/static/media/logo.654b257855163abe795d.png';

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

function buildMetaTags(meta) {
  return `
  <title>${meta.title}</title>
  <meta name="description" content="${meta.description}" />
  <meta name="keywords" content="${meta.keywords}" />
  <link rel="canonical" href="${meta.url}" />
  <meta property="og:title" content="${meta.title}" />
  <meta property="og:description" content="${meta.description}" />
  <meta property="og:image" content="${meta.image}" />
  <meta property="og:url" content="${meta.url}" />
  <meta property="og:type" content="article" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${meta.title}" />
  <meta name="twitter:description" content="${meta.description}" />
  <meta name="twitter:image" content="${meta.image}" />`;
}

function injectIntoHtml(html, meta) {
  return html
    .replace(/<title>[\s\S]*?<\/title>/g, '')
    .replace(/<meta\s+name="description"[^>]*\/?>/g, '')
    .replace(/<meta\s+name="keywords"[^>]*\/?>/g, '')
    .replace(/<link\s+rel="canonical"[^>]*\/?>/g, '')
    .replace(/<meta\s+property="og:[^"]*"[^>]*\/?>/g, '')
    .replace(/<meta\s+name="twitter:[^"]*"[^>]*\/?>/g, '')
    .replace('</head>', `${buildMetaTags(meta)}\n</head>`);
}

async function run() {
  const baseHtml = fs.readFileSync(indexPath, 'utf8');

  let blogs = [];
  try {
    const result = await fetchBlogs();
    blogs = result.data || [];
    console.log(`Fetched ${blogs.length} blogs`);
  } catch (err) {
    console.warn('Could not fetch blogs:', err.message);
    return;
  }

  const blogDir = path.join(buildDir, 'blog');
  if (!fs.existsSync(blogDir)) fs.mkdirSync(blogDir);

  let count = 0;
  for (const blog of blogs) {
    if (!blog.slug) continue;

    const seo = blog.seoMetadata || {};
    const plainText = (blog.content || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

    const meta = {
      title: seo.metaTitle || blog.title,
      description: seo.metaDescription || plainText.substring(0, 160),
      keywords: (seo.keywords || []).join(', '),
      url: `https://www.rowthtech.com/blog/${blog.slug}`,
      image: seo.ogImage || blog.coverImage?.url || ogImage,
    };

    const html = injectIntoHtml(baseHtml, meta);
    fs.writeFileSync(path.join(blogDir, `${blog.slug}.html`), html, 'utf8');
    console.log(`Created /blog/${blog.slug}.html`);
    count++;
  }

  console.log(`Done — ${count} blog HTML files generated`);
}

run();
