// Load environment variables FIRST before any other require that reads process.env
require('./config/env.config');

const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const path = require('path');
const fs = require('fs');
const morgan = require('morgan');
const nodemailer = require("nodemailer");
const SeoBlogModel = require('./models/seo-blog.model');

const app = express();
app.use(cors({ origin: "*" }));
app.use(bodyParser.json());
app.use(morgan('dev'));
const Port = process.env.PORT || 8081;
require("./config/db.config.js");
require("./routes/index.js")(app);

// Per-route OG meta tag definitions
const routeMeta = {
  '/': {
    title: 'Mobile App Development Company | Custom Software Development',
    description: 'Transform your ideas into powerful apps with RowthTech, a trusted mobile app development company delivering secure, scalable Android and iOS solutions.',
    url: 'https://www.rowthtech.com',
  },
  '/home': {
    title: 'Mobile App Development Company | Custom Software Development',
    description: 'Transform your ideas into powerful apps with RowthTech, a trusted mobile app development company delivering secure, scalable Android and iOS solutions.',
    url: 'https://www.rowthtech.com/home',
  },
  '/about': {
    title: 'Mobile App Development Agency | Application Development Company',
    description: 'RowthTech is a global mobile app development agency offering innovative Android, iOS, and cross-platform solutions for startups and enterprises worldwide.',
    url: 'https://www.rowthtech.com/about',
  },
  '/services': {
    title: 'Custom Software Development Services | Rowthtech',
    description: 'Rowthtech offers tailor-made software development services including web development, mobile apps, API development, and system integrations since 2018.',
    url: 'https://www.rowthtech.com/services',
  },
  '/careers': {
    title: 'Join Our Team - Careers at Rowthtech | Software Development Jobs',
    description: 'Join the Rowthtech family! Explore career opportunities in software development, mobile app development, and technology innovation.',
    url: 'https://www.rowthtech.com/careers',
  },
  '/blog': {
    title: 'Tech Insights & Development Blog | Rowthtech',
    description: 'Explore Rowthtech\'s blog for the latest insights on software development, mobile apps, web technologies, and digital transformation trends.',
    url: 'https://www.rowthtech.com/blog',
  },
  '/portfolio': {
    title: 'RowthTech Portfolio | Mobile App & Software Development Projects',
    description: 'Explore RowthTech\'s portfolio of successful mobile app and software development projects including Edureka, Turns, Seekh, and more innovative solutions.',
    url: 'https://www.rowthtech.com/portfolio',
  },
  '/mobiledevelopment': {
    title: 'Mobile App Development Services | RowthTech',
    description: 'Expert mobile app development services for Android, iOS, and cross-platform solutions. RowthTech builds scalable, high-performance mobile applications.',
    url: 'https://www.rowthtech.com/mobiledevelopment',
  },
  '/healthcare-software-development-usa/': {
    title: 'Healthcare App Development | RowthTech',
    description: 'Custom healthcare software and mobile app development solutions by RowthTech. Secure, compliant, and patient-centric digital health platforms.',
    url: 'https://www.rowthtech.com/healthcare-software-development-usa/',
  },
  '/real-estate-software-development-usa/': {
    title: 'Real Estate App Development | RowthTech',
    description: 'RowthTech builds powerful real estate platforms with virtual tours, listings management, and seamless property transaction experiences.',
    url: 'https://www.rowthtech.com/real-estate-software-development-usa/',
  },
  '/automotive': {
    title: 'Automotive Software Development | RowthTech',
    description: 'Smart automotive software solutions by RowthTech including fleet tracking, connected vehicle platforms, and dealer management systems.',
    url: 'https://www.rowthtech.com/automotive',
  },
  '/banking': {
    title: 'Banking & Fintech App Development | RowthTech',
    description: 'Secure and scalable banking software and fintech app development by RowthTech. Modern digital banking solutions for financial institutions.',
    url: 'https://www.rowthtech.com/banking',
  },
  '/finance': {
    title: 'Finance App Development | RowthTech',
    description: 'Custom finance and investment app development by RowthTech. Build secure, user-friendly financial platforms for your business.',
    url: 'https://www.rowthtech.com/finance',
  },
  '/e-learning-software-development-usa/': {
    title: 'E-Learning App Development | RowthTech',
    description: 'Engaging e-learning and EdTech app development by RowthTech. Interactive, gamified learning platforms for students and enterprises.',
    url: 'https://www.rowthtech.com/e-learning-software-development-usa/',
  },
  '/food': {
    title: 'Food & Beverage App Development | RowthTech',
    description: 'Custom food delivery and restaurant management app development by RowthTech. Streamline orders, delivery, and customer engagement.',
    url: 'https://www.rowthtech.com/food',
  },
  '/cto': {
    title: 'CTO as a Service | RowthTech',
    description: 'RowthTech offers CTO as a Service to help startups and enterprises with technology strategy, architecture, and digital transformation leadership.',
    url: 'https://www.rowthtech.com/cto',
  },
  '/cost-estimation': {
    title: 'App Development Cost Estimator | RowthTech',
    description: 'Get an instant estimate for your mobile app or software development project with RowthTech\'s free cost estimation tool.',
    url: 'https://www.rowthtech.com/cost-estimation',
  },
};

const ogImage = 'https://www.rowthtech.com/static/media/logo.654b257855163abe795d.png';

function injectMetaTags(html, meta) {
  const ogTags = `
    <title>${meta.title}</title>
    <meta name="description" content="${meta.description}" />
    <meta property="og:title" content="${meta.title}" />
    <meta property="og:description" content="${meta.description}" />
    <meta property="og:image" content="${ogImage}" />
    <meta property="og:url" content="${meta.url}" />
    <meta property="og:type" content="website" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${meta.title}" />
    <meta name="twitter:description" content="${meta.description}" />
    <meta name="twitter:image" content="${ogImage}" />`;

  // Replace existing og tags and title in the static index.html
  return html
    .replace(/<title>[\s\S]*?<\/title>/g, '')
    .replace(/<meta\s+property="og:[^"]*"[^>]*\/?>/g, '')
    .replace(/<meta\s+name="twitter:[^"]*"[^>]*\/?>/g, '')
    .replace(/<meta\s+name="description"[^>]*\/?>/g, '')
    .replace('</head>', `${ogTags}\n  </head>`);
}


app.post(["/api/sendmail", "/api/sendrequirementmail"], async (req, res) => {
  let user = req.body;
  const message = user.message || user.msg || user.description || "";
  const organization = user.place || user.org || user.organization || "";

  if (!user.name || !user.email || !user.phone) {
    return res.status(400).json({
      status: 400,
      message: "Name, email, and phone are required",
    });
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.MAIL_USER || "vikram.rowthtech@gmail.com",
      pass: process.env.MAIL_PASS || "hiqd potr yzam mfcp",
    },
  });

  const details = {
    from: process.env.MAIL_FROM || process.env.MAIL_USER || "vikram.rowthtech@gmail.com",
    to: process.env.MAIL_TO || "raavishdahuja@rowthtech.com",
    cc: process.env.MAIL_CC || "mukeshbhandari@rowthtech.com",
    // adding bcc for testing
    bcc: process.env.MAIL_BCC || "support@rowthtech.com",
    subject: "New inquiry received",
    text: "email",
    html: `<strong>Rowth Tech User Email. </strong>
        <ul>
             <li>Name:${user.name}</li>
             <li>Email: ${user.email}</li>
            <li>Phone: ${user.phone}</li>
            <li>Org: ${organization}</li> 
            <li>MSG: ${message}</li>
        </ul> `,
  };

  try {
    const info = await transporter.sendMail(details);
    if (info) {
      res.status(200).json({ status: 200, message: "successfully send mail" });
    }
  } catch (error) {
    console.error(error)
    res.status(500).json({ status: 500, message: "Failed to send mail" });
  }
});

app.use(express.static(path.join(__dirname, "user"), { extensions: ['html'] }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.get("*", async (req, res) => {
  const route = req.path.toLowerCase().replace(/\/$/, '') || '/';
  const indexPath = path.join(__dirname, "user", "index.html");

  // Check if this is a blog detail page: /blog/:url
  const blogMatch = req.path.match(/^\/blog\/([a-zA-Z0-9-_]+)$/);

  if (blogMatch) {
    try {
      const blog = await SeoBlogModel.findOne({ slug: blogMatch[1], status: 'published' }).lean();
      if (blog) {
        const seo = blog.seoMetadata || {};
        const plainText = (blog.content || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
        const meta = {
          title: seo.metaTitle || blog.title,
          description: seo.metaDescription || plainText.substring(0, 160),
          keywords: (seo.keywords || []).join(', '),
          url: `https://www.rowthtech.com/blog/${blog.slug}`,
          image: seo.ogImage || blog.coverImage?.url || ogImage,
        };
        const html = await fs.promises.readFile(indexPath, 'utf8');
        const ogTags = `
    <title>${meta.title}</title>
    <meta name="description" content="${meta.description}" />
    <meta name="keywords" content="${meta.keywords}" />
    <meta property="og:title" content="${meta.title}" />
    <meta property="og:description" content="${meta.description}" />
    <meta property="og:image" content="${meta.image}" />
    <meta property="og:url" content="${meta.url}" />
    <meta property="og:type" content="article" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${meta.title}" />
    <meta name="twitter:description" content="${meta.description}" />
    <meta name="twitter:image" content="${meta.image}" />`;
        const result = html
          .replace(/<title>[\s\S]*?<\/title>/g, '')
          .replace(/<meta\s+property="og:[^"]*"[^>]*\/?>/g, '')
          .replace(/<meta\s+name="twitter:[^"]*"[^>]*\/?>/g, '')
          .replace(/<meta\s+name="description"[^>]*\/?>/g, '')
          .replace(/<meta\s+name="keywords"[^>]*\/?>/g, '')
          .replace('</head>', `${ogTags}\n  </head>`);
        return res.send(result);
      }
    } catch (err) {
      console.error('[SEO] Blog meta injection error:', err.message);
    }
  }

  const meta = routeMeta[route];

  if (meta) {
    fs.readFile(indexPath, 'utf8', (err, html) => {
      if (err) {
        console.log(`[SEO] readFile error:`, err.message);
        return res.sendFile(indexPath);
      }
      const result = injectMetaTags(html, meta);
      res.send(result);
    });
  } else {
    res.sendFile(indexPath);
  }
});

app.listen(Port, () => {
  console.log(`server is running in port ${Port}`);
});
