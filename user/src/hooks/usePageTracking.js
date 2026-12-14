// Custom hook for SPA page tracking
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { trackPageView } from '../utils/analytics';

// Page titles mapping
const pageTitles = {
  '/': 'Home - RowthTech',
  '/home': 'Home - RowthTech',
  '/about': 'About Us - RowthTech',
  '/services': 'Services - RowthTech',
  '/mobiledevelopment': 'Mobile Development - RowthTech',
  '/portfolio': 'Portfolio - RowthTech',
  '/careers': 'Careers - RowthTech',
  '/blog': 'Blog - RowthTech',
  '/finance': 'Finance Solutions - RowthTech',
  '/banking': 'Banking Solutions - RowthTech',
  '/healthcare-software-development-usa/': 'Healthcare Solutions - RowthTech',
  '/elearning': 'E-Learning - RowthTech',
  '/food': 'Food & Beverages - RowthTech',
  '/real-estate-software-development-usa/': 'Real Estate - RowthTech',
  '/automotive': 'Automotive - RowthTech',
  '/cto': 'CTO Services - RowthTech',
  '/cost-estimation': 'Cost Estimation - RowthTech',
  '/cookies': 'Cookie Policy - RowthTech',
  '/privacypolicy': 'Privacy Policy - RowthTech'
};

export const usePageTracking = () => {
  const location = useLocation();

  useEffect(() => {
    const pagePath = location.pathname;
    const pageTitle = pageTitles[pagePath] || `${pagePath} - RowthTech`;
    
    // Track page view
    trackPageView(pagePath, pageTitle);
    
    // Update document title
    document.title = pageTitle;
  }, [location]);
};