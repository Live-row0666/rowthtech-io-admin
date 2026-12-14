'use strict';
/**
 * techDetect.js
 * Lightweight technology fingerprinting from HTTP response headers + HTML body.
 * Returns: [{ name, category, version, evidence }]
 * No CVE lookup — just tech identification.
 */

// Each rule: { name, category, patterns: [{ in: 'html'|'header', key?, regex, version? }] }
const RULES = [
  // CMS
  { name: 'WordPress', category: 'CMS', patterns: [
    { in: 'html', regex: /wp-content\/|wp-includes\//i },
    { in: 'html', regex: /wordpress/i },
  ]},
  { name: 'Joomla', category: 'CMS', patterns: [
    { in: 'html', regex: /\/components\/com_|joomla/i },
  ]},
  { name: 'Drupal', category: 'CMS', patterns: [
    { in: 'html', regex: /drupal\.js|Drupal\.settings/i },
    { in: 'header', key: 'x-generator', regex: /drupal/i },
  ]},
  { name: 'Shopify', category: 'E-commerce', patterns: [
    { in: 'html', regex: /cdn\.shopify\.com|Shopify\.theme/i },
  ]},
  { name: 'Wix', category: 'Website Builder', patterns: [
    { in: 'html', regex: /wix\.com\/|_wix_/i },
  ]},
  { name: 'Squarespace', category: 'Website Builder', patterns: [
    { in: 'html', regex: /squarespace\.com|static\.squarespace/i },
  ]},
  { name: 'Webflow', category: 'Website Builder', patterns: [
    { in: 'html', regex: /webflow\.com|data-wf-/i },
  ]},

  // JS Frameworks
  { name: 'React', category: 'JS Framework', patterns: [
    { in: 'html', regex: /data-reactroot|__REACT_DEVTOOLS|react\.development\.js|react\.production\.min\.js/i },
    { in: 'html', regex: /__reactFiber|__reactContainer/i },
  ]},
  { name: 'Vue.js', category: 'JS Framework', patterns: [
    { in: 'html', regex: /vue\.js|vue\.min\.js|__vue__|data-v-/i },
  ]},
  { name: 'Angular', category: 'JS Framework', patterns: [
    { in: 'html', regex: /ng-version=|angular\.js|angular\.min\.js/i },
  ]},
  { name: 'Next.js', category: 'JS Framework', patterns: [
    { in: 'html', regex: /__NEXT_DATA__|_next\/static/i },
  ]},
  { name: 'Nuxt.js', category: 'JS Framework', patterns: [
    { in: 'html', regex: /__NUXT__|_nuxt\//i },
  ]},
  { name: 'Svelte', category: 'JS Framework', patterns: [
    { in: 'html', regex: /svelte-|__svelte/i },
  ]},

  // JS Libraries
  { name: 'jQuery', category: 'JS Library', patterns: [
    { in: 'html', regex: /jquery[.-](\d+\.\d+[\.\d]*)(\.min)?\.js/i, version: 1 },
    { in: 'html', regex: /jquery\.js|jquery\.min\.js/i },
  ]},
  { name: 'Bootstrap', category: 'CSS Framework', patterns: [
    { in: 'html', regex: /bootstrap[.-](\d+\.\d+[\.\d]*)(\.min)?\.css/i, version: 1 },
    { in: 'html', regex: /bootstrap\.css|bootstrap\.min\.css/i },
  ]},
  { name: 'Tailwind CSS', category: 'CSS Framework', patterns: [
    { in: 'html', regex: /tailwindcss|tailwind\.min\.css/i },
  ]},

  // Web Servers
  { name: 'Nginx', category: 'Web Server', patterns: [
    { in: 'header', key: 'server', regex: /nginx\/?(\d+\.\d+[\.\d]*)?/i, version: 1 },
  ]},
  { name: 'Apache', category: 'Web Server', patterns: [
    { in: 'header', key: 'server', regex: /apache\/?(\d+\.\d+[\.\d]*)?/i, version: 1 },
  ]},
  { name: 'Microsoft IIS', category: 'Web Server', patterns: [
    { in: 'header', key: 'server', regex: /microsoft-iis\/?(\d+\.\d+)?/i, version: 1 },
  ]},
  { name: 'LiteSpeed', category: 'Web Server', patterns: [
    { in: 'header', key: 'server', regex: /litespeed/i },
  ]},
  { name: 'Caddy', category: 'Web Server', patterns: [
    { in: 'header', key: 'server', regex: /caddy/i },
  ]},

  // CDN / Cloud
  { name: 'Cloudflare', category: 'CDN / WAF', patterns: [
    { in: 'header', key: 'server', regex: /cloudflare/i },
    { in: 'header', key: 'cf-ray', regex: /.+/ },
  ]},
  { name: 'AWS CloudFront', category: 'CDN', patterns: [
    { in: 'header', key: 'x-amz-cf-id', regex: /.+/ },
    { in: 'header', key: 'via', regex: /cloudfront/i },
  ]},
  { name: 'Fastly', category: 'CDN', patterns: [
    { in: 'header', key: 'x-served-by', regex: /cache-/i },
    { in: 'header', key: 'fastly-restarts', regex: /.+/ },
  ]},
  { name: 'Vercel', category: 'Hosting', patterns: [
    { in: 'header', key: 'x-vercel-id', regex: /.+/ },
    { in: 'header', key: 'server', regex: /vercel/i },
  ]},
  { name: 'Netlify', category: 'Hosting', patterns: [
    { in: 'header', key: 'x-nf-request-id', regex: /.+/ },
    { in: 'header', key: 'server', regex: /netlify/i },
  ]},

  // Analytics / Marketing
  { name: 'Google Analytics', category: 'Analytics', patterns: [
    { in: 'html', regex: /google-analytics\.com\/analytics\.js|gtag\(|UA-\d{4,}-\d+|G-[A-Z0-9]+/i },
  ]},
  { name: 'Google Tag Manager', category: 'Tag Manager', patterns: [
    { in: 'html', regex: /googletagmanager\.com\/gtm\.js|GTM-[A-Z0-9]+/i },
  ]},
  { name: 'HubSpot', category: 'Marketing', patterns: [
    { in: 'html', regex: /js\.hs-scripts\.com|hubspot\.com/i },
  ]},
  { name: 'Intercom', category: 'Customer Support', patterns: [
    { in: 'html', regex: /widget\.intercom\.io|intercomSettings/i },
  ]},
  { name: 'Hotjar', category: 'Analytics', patterns: [
    { in: 'html', regex: /static\.hotjar\.com|hjid:/i },
  ]},

  // Backend / Runtime
  { name: 'PHP', category: 'Programming Language', patterns: [
    { in: 'header', key: 'x-powered-by', regex: /php\/?(\d+\.\d+[\.\d]*)?/i, version: 1 },
  ]},
  { name: 'Node.js', category: 'Runtime', patterns: [
    { in: 'header', key: 'x-powered-by', regex: /express|node\.js/i },
  ]},
  { name: 'ASP.NET', category: 'Framework', patterns: [
    { in: 'header', key: 'x-powered-by', regex: /asp\.net/i },
    { in: 'header', key: 'x-aspnet-version', regex: /.+/ },
  ]},
  { name: 'Ruby on Rails', category: 'Framework', patterns: [
    { in: 'header', key: 'x-powered-by', regex: /phusion passenger/i },
    { in: 'html', regex: /rails-ujs|action_cable/i },
  ]},

  // Security / Auth
  { name: 'reCAPTCHA', category: 'Security', patterns: [
    { in: 'html', regex: /google\.com\/recaptcha|grecaptcha/i },
  ]},
  { name: 'Cloudflare Turnstile', category: 'Security', patterns: [
    { in: 'html', regex: /challenges\.cloudflare\.com\/turnstile/i },
  ]},

  // Fonts / CDN
  { name: 'Google Fonts', category: 'Font Service', patterns: [
    { in: 'html', regex: /fonts\.googleapis\.com/i },
  ]},
  { name: 'Font Awesome', category: 'Icon Library', patterns: [
    { in: 'html', regex: /font-awesome|fontawesome/i },
  ]},
];

/**
 * Detect technologies from HTTP response headers + HTML body.
 * @param {object} res - { headers: {}, body: '' }
 * @returns {Array<{ name, category, version, evidence }>}
 */
function detectTechnologies(res) {
  if (!res) return [];
  const headers = res.headers || {};
  const html = (res.body || '').slice(0, 300_000);
  const found = new Map();

  for (const rule of RULES) {
    if (found.has(rule.name)) continue;
    for (const pat of rule.patterns) {
      let match = null;
      if (pat.in === 'header') {
        const val = headers[pat.key] || '';
        match = val.match(pat.regex);
      } else {
        match = html.match(pat.regex);
      }
      if (match) {
        const version = pat.version && match[pat.version] ? match[pat.version] : null;
        found.set(rule.name, { name: rule.name, category: rule.category, version, evidence: pat.in });
        break;
      }
    }
  }

  return [...found.values()];
}

module.exports = { detectTechnologies };
