const { SitemapStream, streamToPromise } = require("sitemap");
const fs = require("fs");
const path = require("path");
const axios = require("axios");

const hostname = "https://www.rowthtech.com";

// ✅ Static React routes
const routes = [
    "/",
    "/about",
    "/cto",
    "/e-learning-software-development-usa/",
    "/healthcare-software-development-usa/",
    "/real-estate-software-development-usa/",
    "/blog",
];

// ✅ Blog API
const BLOG_API =
    "https://www.rowthtech.com/api/seo-blogs?user=true&limit=10&searchL=&category=&status=published";

async function fetchAllBlogs() {
    let allBlogs = [];
    let page = 1;
    let hasMore = true;

    while (hasMore) {
        try {
            const url = `${BLOG_API}&page=${page}`;
            console.log(`📦 Fetching blogs page ${page}`);

            const res = await axios.get(url);
            const blogs = res.data?.data || [];

            if (blogs.length === 0) {
                hasMore = false;
            } else {
                allBlogs.push(...blogs);
                page++;
            }
        } catch (err) {
            console.error("Blog fetch error:", err.message);
            hasMore = false;
        }
    }

    return allBlogs;
}

async function generateSitemap() {
    try {
        const sitemap = new SitemapStream({ hostname });

        // ✅ Static pages
        routes.forEach((route) => {
            sitemap.write({
                url: route,
                changefreq: "weekly",
                priority: route === "/" ? 1.0 : 0.8,
            });
        });

        // ✅ Dynamic blogs
        const blogs = await fetchAllBlogs();

        console.log(`📝 Total blogs found: ${blogs.length}`);

        blogs.forEach((blog) => {
            const slug = blog.slug || blog.urlSlug;

            if (!slug) return;

            sitemap.write({
                url: `/blog/${slug}`,
                changefreq: "weekly",
                priority: 0.7,
                lastmod: blog.updatedAt || blog.createdAt,
            });
        });

        sitemap.end();

        const xml = await streamToPromise(sitemap);

        // ✅ Correct public folder path
        const outputPath = path.join(
            __dirname,
            "public",
            "sitemap.xml"
        );

        fs.writeFileSync(outputPath, xml.toString());

        console.log("✅ Dynamic sitemap generated successfully!");
    } catch (error) {
        console.error("❌ Sitemap generation failed:", error);
    }
}

generateSitemap();