//
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Static SEO config (ONLY for static routes)
const seoConfig = {
  '/': {
    title: 'Mobile App Development Company | Custom Software Development',
    description:
      'Transform your ideas into powerful apps with RowthTech, a trusted mobile app development company delivering secure, scalable Android and iOS solutions.',
    canonical: 'https://www.rowthtech.com/'
  },
  '/home': {
    title: 'Home - RowthTech',
    description:
      'Transform your ideas into powerful apps with RowthTech, a trusted mobile app development company delivering secure, scalable Android and iOS solutions.',
    canonical: 'https://www.rowthtech.com/'
  },
  '/about': {
    title: 'About Us - RowthTech',
    description:
      'RowthTech is a global mobile app development agency offering innovative Android, iOS, and cross-platform solutions for startups and enterprises worldwide.',
    canonical: 'https://www.rowthtech.com/about'
  },
  '/services': {
    title: 'Services - RowthTech',
    description:
      'Comprehensive software development services including mobile app development, web development, and custom software solutions.',
    canonical: 'https://www.rowthtech.com/services'
  },
  '/mobiledevelopment': {
    title: 'Mobile Development - RowthTech',
    description:
      'Expert mobile app development services for iOS and Android. Custom mobile solutions to drive your business growth.',
    canonical: 'https://www.rowthtech.com/mobiledevelopment'
  },
  '/portfolio': {
    title: 'Portfolio - RowthTech',
    description:
      'Explore our portfolio of successful mobile apps, web applications, and software development projects.',
    canonical: 'https://www.rowthtech.com/portfolio'
  },
  '/careers': {
    title: 'Careers - RowthTech',
    description:
      'Join our team of talented developers and engineers. Explore career opportunities at RowthTech.',
    canonical: 'https://www.rowthtech.com/careers'
  },
  '/blog': {
    title: 'Tech Insights & Development Blog | RowthTech',
    description:
      'Explore RowthTech’s blog for insights on software development, AI, web technologies, and digital transformation.',
    canonical: 'https://www.rowthtech.com/blog'
  },
  '/finance': {
    title: 'Finance Solutions - RowthTech',
    description:
      'Custom financial software solutions and fintech applications to streamline your financial operations.',
    canonical: 'https://www.rowthtech.com/finance'
  },
  '/banking': {
    title: 'Banking Solutions - RowthTech',
    description:
      'Secure banking software solutions and digital banking applications for modern financial institutions.',
    canonical: 'https://www.rowthtech.com/banking'
  },
  '/healthcare-software-development-usa/': {
    title: 'Healthcare Solutions - RowthTech',
    description:
      'Partner with RowthTech, a healthcare app development company delivering HIPAA-ready telehealth apps, EHR systems, & secure digital solutions for providers.',
    canonical: 'https://www.rowthtech.com/healthcare-software-development-usa/'
  },
  '/e-learning-software-development-usa/': {
    title: 'E-Learning - RowthTech',
    description:
      'Looking for an e learning software development company? RowthTech builds custom LMS platforms, mobile learning apps, and interactive EdTech solutions.',
    canonical: 'https://www.rowthtech.com/e-learning-software-development-usa/'
  },
  '/food': {
    title: 'Food & Beverage Solutions - RowthTech',
    description:
      'Digital solutions for the food and beverage industry including restaurant management systems.',
    canonical: 'https://www.rowthtech.com/food'
  },
  '/real-estate-software-development-usa/': {
    title: 'Real Estate Solutions - RowthTech',
    description:
      'Build powerful property platforms with RowthTech real estate software development services including listing portals, CRM systems, and smart digital tools.',
    canonical: 'https://www.rowthtech.com/real-estate-software-development-usa/'
  },
  '/automotive': {
    title: 'Automotive Solutions - RowthTech',
    description:
      'Automotive software solutions and connected car applications.',
    canonical: 'https://www.rowthtech.com/automotive'
  },
  '/cto': {
    title: 'CTO Services | RowthTech',
    description:
      'RowthTech delivers on-demand CTO services for startups and businesses, helping plan tech architecture, product strategy, and scalable software development.',
    canonical: 'https://www.rowthtech.com/cto'
  },
  '/cost-estimation': {
    title: 'Cost Estimation - RowthTech',
    description:
      'Accurate cost estimation for software development projects.',
    canonical: 'https://www.rowthtech.com/cost-estimation'
  },
  '/cookies': {
    title: 'Cookie Policy - RowthTech',
    description:
      'Learn how RowthTech uses cookies and similar technologies.',
    canonical: 'https://www.rowthtech.com/cookies'
  },
  '/privacypolicy': {
    title: 'Privacy Policy - RowthTech',
    description:
      'How RowthTech collects, uses, and protects your personal data.',
    canonical: 'https://www.rowthtech.com/privacypolicy'
  }
};

export const useSEO = () => {
  const location = useLocation();

  useEffect(() => {
    const pathname = location.pathname;

    const isBlogListing = pathname === '/blog';
    const isBlogDetail = pathname.startsWith('/blog/');
    const isKnownStaticRoute = !!seoConfig[pathname];

    // REAL 404 detection (FIXED)
    const is404 = !isKnownStaticRoute && !isBlogDetail && pathname !== '/';

    let config;

    // BLOG DETAIL SEO
    if (isBlogDetail) {
      config = {
        title: 'Blog | RowthTech',
        description:
          'Read expert insights from RowthTech on software development, AI, digital transformation, and emerging technologies.',
        canonical: `https://www.rowthtech.com${pathname}`
      };
    }
    // STATIC ROUTES
    else if (isKnownStaticRoute) {
      config = seoConfig[pathname];
    }
    // REAL 404
    else if (is404) {
      config = {
        title: '404 - Page Not Found | RowthTech',
        description:
          'The page you are looking for could not be found. Please return to the homepage.',
        canonical: 'https://www.rowthtech.com/404'
      };
    }
    // FALLBACK
    else {
      config = {
        title: 'RowthTech',
        description:
          'RowthTech is a leading software development company.',
        canonical: `https://www.rowthtech.com${pathname}`
      };
    }

    // TITLE
    document.title = config.title;

    // META DESCRIPTION
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', config.description);

    // CANONICAL
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', config.canonical);

    // ROBOTS (THIS IS THE IMPORTANT PART)
    let robotsMeta = document.querySelector('meta[name="robots"]');
    if (!robotsMeta) {
      robotsMeta = document.createElement('meta');
      robotsMeta.setAttribute('name', 'robots');
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.setAttribute(
      'content',
      is404 ? 'noindex, nofollow' : 'index, follow'
    );

  }, [location.pathname]);
};
