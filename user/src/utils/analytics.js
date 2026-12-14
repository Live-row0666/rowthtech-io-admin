// Analytics utility functions for GTM and GA4

// Initialize dataLayer if it doesn't exist
window.dataLayer = window.dataLayer || [];

// GTM Event tracking function
export const gtmEvent = (eventName, parameters = {}) => {
  window.dataLayer.push({
    event: eventName,
    ...parameters
  });
};

// Page view tracking for SPA routing
export const trackPageView = (pagePath, pageTitle) => {
  gtmEvent('page_view', {
    page_path: pagePath,
    page_title: pageTitle,
    page_location: window.location.href
  });
};

// Form submission tracking
export const trackFormSubmission = (formName, formId = '') => {
  gtmEvent('form_submit', {
    form_name: formName,
    form_id: formId
  });
};

// Contact form tracking
export const trackContactForm = (formType = 'contact') => {
  gtmEvent('generate_lead', {
    form_type: formType,
    event_category: 'engagement',
    event_label: 'contact_form'
  });
};

// Service page visits
export const trackServiceView = (serviceName) => {
  gtmEvent('view_item', {
    item_category: 'service',
    item_name: serviceName,
    event_category: 'engagement'
  });
};

// Portfolio item views
export const trackPortfolioView = (portfolioItem) => {
  gtmEvent('view_item', {
    item_category: 'portfolio',
    item_name: portfolioItem,
    event_category: 'engagement'
  });
};

// Cost estimation tool usage
export const trackCostEstimation = (estimationType, estimatedValue = null) => {
  gtmEvent('begin_checkout', {
    currency: 'USD',
    value: estimatedValue,
    estimation_type: estimationType,
    event_category: 'conversion'
  });
};

// Career page interactions
export const trackCareerInteraction = (action, jobTitle = '') => {
  gtmEvent('select_content', {
    content_type: 'career',
    content_id: jobTitle,
    action: action,
    event_category: 'engagement'
  });
};

// Blog interactions
export const trackBlogView = (blogTitle, blogUrl) => {
  gtmEvent('view_item', {
    item_category: 'blog',
    item_name: blogTitle,
    item_id: blogUrl,
    event_category: 'content'
  });
};

// Phone number clicks
export const trackPhoneClick = (phoneNumber) => {
  gtmEvent('generate_lead', {
    method: 'phone',
    phone_number: phoneNumber,
    event_category: 'conversion'
  });
};

// Email clicks
export const trackEmailClick = (emailAddress) => {
  gtmEvent('generate_lead', {
    method: 'email',
    email_address: emailAddress,
    event_category: 'conversion'
  });
};

// Social media clicks
export const trackSocialClick = (platform, action = 'click') => {
  gtmEvent('share', {
    method: platform,
    content_type: 'website',
    action: action,
    event_category: 'social_engagement'
  });
};