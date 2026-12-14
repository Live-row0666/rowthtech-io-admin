const fs = require('fs');
const path = require('path');

const buildDir = path.join(__dirname, 'build');
const indexPath = path.join(buildDir, 'index.html');
const ogImage = 'https://www.rowthtech.com/static/media/logo.654b257855163abe795d.png';

const routeMeta = {
  'index': {
    title: 'Mobile App Development Company | Custom Software Development',
    description: 'Transform your ideas into powerful apps with RowthTech, a trusted mobile app development company delivering secure, scalable Android and iOS solutions.',
    url: 'https://www.rowthtech.com',
    canonical: 'https://www.rowthtech.com/',
    image: 'https://www.rowthtech.com/static/media/logo.654b257855163abe795d.png'
  },
  'about': {
    title: 'Mobile App Development Agency | Application Development Company',
    description: 'RowthTech is a global mobile app development agency offering innovative Android, iOS, and cross-platform solutions for startups and enterprises worldwide.',
    url: 'https://www.rowthtech.com/about',
    canonical: 'https://www.rowthtech.com/about',
    image: 'https://www.rowthtech.com/static/media/logo.654b257855163abe795d.png'
  },
  'services': {
    title: 'Custom Software Development Services | Rowthtech',
    description: 'Rowthtech offers tailor-made software development services including web development, mobile apps, API development, and system integrations since 2018.',
    url: 'https://www.rowthtech.com/services',
    canonical: 'https://www.rowthtech.com/services',
    image: 'https://www.rowthtech.com/static/media/logo.654b257855163abe795d.png'

  },
  'careers': {
    title: 'Join Our Team - Careers at Rowthtech | Software Development Jobs',
    description: 'Join the Rowthtech family! Explore career opportunities in software development, mobile app development, and technology innovation.',
    url: 'https://www.rowthtech.com/careers',
    canonical: 'https://www.rowthtech.com/careers',
    image: 'https://www.rowthtech.com/static/media/logo.654b257855163abe795d.png'

  },
  'blog': {
    title: 'Tech Insights & Development Blog | Rowthtech',
    description: "Explore Rowthtech's blog for the latest insights on software development, mobile apps, web technologies, and digital transformation trends.",
    url: 'https://www.rowthtech.com/blog',
    canonical: 'https://www.rowthtech.com/blog', 
    image: 'https://www.rowthtech.com/static/media/logo.654b257855163abe795d.png'

  },
  'portfolio': {
    title: 'RowthTech Portfolio | Mobile App & Software Development Projects',
    description: "Explore RowthTech's portfolio of successful mobile app and software development projects.",
    url: 'https://www.rowthtech.com/portfolio',
    canonical: 'https://www.rowthtech.com/portfolio',
    image: 'https://www.rowthtech.com/static/media/logo.654b257855163abe795d.png',
    image: 'https://www.rowthtech.com/static/media/logo.654b257855163abe795d.png'


  },
  'mobiledevelopment': {
    title: 'Mobile App Development Services | RowthTech',
    description: 'Expert mobile app development services for Android, iOS, and cross-platform solutions.',
    url: 'https://www.rowthtech.com/mobiledevelopment',
    canonical: 'https://www.rowthtech.com/mobiledevelopment',
    image: 'https://www.rowthtech.com/static/media/logo.654b257855163abe795d.png'

  },
  'healthcare': {
    title: 'Healthcare Software Development Company|Healthcare App Development',
    description: 'Partner with RowthTech, a healthcare app development company delivering HIPAA-ready telehealth apps, EHR systems, & secure digital solutions for providers.',
    url: 'https://www.rowthtech.com/healthcare-software-development-usa/',
    canonical: 'https://www.rowthtech.com/healthcare-software-development-usa/',
    image: 'https://www.rowthtech.com/static/media/logo.654b257855163abe795d.png'

  },
  'realestate': {
    title: 'Real Estate Software Development Company| RowthTech',
    description: 'Build powerful property platforms with RowthTech real estate software development services including listing portals, CRM systems, and smart digital tools.',
    url: 'https://www.rowthtech.com/real-estate-software-development-usa/',
    canonical: 'https://www.rowthtech.com/real-estate-software-development-usa/',
    image: 'https://www.rowthtech.com/static/media/logo.654b257855163abe795d.png'

  },
  'automotive': {
    title: 'Automotive Software Development | RowthTech',
    description: 'Smart automotive software solutions by RowthTech including fleet tracking and connected vehicle platforms.',
    url: 'https://www.rowthtech.com/automotive',
    canonical: 'https://www.rowthtech.com/automotive',
    image: 'https://www.rowthtech.com/static/media/logo.654b257855163abe795d.png'

  },
  'banking': {
    title: 'Banking & Fintech App Development | RowthTech',
    description: 'Secure and scalable banking software and fintech app development by RowthTech.',
    url: 'https://www.rowthtech.com/banking',
    canonical: 'https://www.rowthtech.com/banking',
    image: 'https://www.rowthtech.com/static/media/logo.654b257855163abe795d.png'

  },
  'finance': {
    title: 'Finance App Development | RowthTech',
    description: 'Custom finance and investment app development by RowthTech.',
    url: 'https://www.rowthtech.com/finance',
    canonical: 'https://www.rowthtech.com/finance',
    image: 'https://www.rowthtech.com/static/media/logo.654b257855163abe795d.png'

  },
  'e-learning': {
    title: 'Best E-learning Software Development Company | RowthTech',
    description: 'Looking for an e learning software development company? RowthTech builds custom LMS platforms, mobile learning apps, and interactive EdTech solutions.',
    url: 'https://www.rowthtech.com/e-learning-software-development-usa/',
    canonical: 'https://www.rowthtech.com/e-learning-software-development-usa/',
    image: 'https://www.rowthtech.com/static/media/logo.654b257855163abe795d.png'

  },
  'food': {
    title: 'Food & Beverage App Development | RowthTech',
    description: 'Custom food delivery and restaurant management app development by RowthTech.',
    url: 'https://www.rowthtech.com/food',
    canonical: 'https://www.rowthtech.com/food',
  },
  'cto': {
    title: 'Virtual CTO Services | Technology Strategy| RowthTech',
    description: 'RowthTech delivers on-demand CTO services for startups and businesses, helping plan tech architecture, product strategy, and scalable software development.',
    url: 'https://www.rowthtech.com/cto',
    canonical: 'https://www.rowthtech.com/cto',
    image: 'https://www.rowthtech.com/static/media/logo.654b257855163abe795d.png'

  },
  'cost-estimation': {
    title: 'App Development Cost Estimator | RowthTech',
    description: "Get an instant estimate for your mobile app or software development project with RowthTech's free cost estimation tool.",
    url: 'https://www.rowthtech.com/cost-estimation',
    canonical: 'https://www.rowthtech.com/cost-estimation',
    image: 'https://www.rowthtech.com/static/media/logo.654b257855163abe795d.png'

  },
};

function buildMetaTags(meta) {
  return `
  <title>${meta.title}</title>
  <meta name="description" content="${meta.description}" />
  <link rel="canonical" href="${meta.canonical}" />
  <meta property="og:title" content="${meta.title}" />
  <meta property="og:description" content="${meta.description}" />
  <meta property="og:image" content="${ogImage}" />
  <meta property="og:url" content="${meta.url}" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${meta.title}" />
  <meta name="twitter:description" content="${meta.description}" />
  <meta name="twitter:image" content="${ogImage}" />`;
}

function injectIntoHtml(html, meta) {
  return html
    .replace(/<title>[\s\S]*?<\/title>/g, '')
    .replace(/<meta\s+name="description"[^>]*\/?>/g, '')
    .replace(/<link\s+rel="canonical"[^>]*\/?>/g, '')
    .replace(/<meta\s+property="og:[^"]*"[^>]*\/?>/g, '')
    .replace(/<meta\s+name="twitter:[^"]*"[^>]*\/?>/g, '')
    .replace('</head>', `${buildMetaTags(meta)}\n</head>`);
}

const baseHtml = fs.readFileSync(indexPath, 'utf8');

Object.entries(routeMeta).forEach(([route, meta]) => {
  const html = injectIntoHtml(baseHtml, meta);
  const outputPath = path.join(buildDir, `${route}.html`);
  fs.writeFileSync(outputPath, html, 'utf8');
  console.log(`✅ Generated ${route}.html`);
});

console.log('✅ Meta injection complete');
