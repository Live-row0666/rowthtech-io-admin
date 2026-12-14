// DataLayer Events Reference for RowthTech Website
// This file shows all the events that will be pushed to dataLayer

// 1. Page View Events (Automatic on route change)
window.dataLayer.push({
  event: 'page_view',
  page_path: '/services',
  page_title: 'Services - RowthTech',
  page_location: 'https://www.rowthtech.com/services'
});

// 2. Form Submission Events
window.dataLayer.push({
  event: 'form_submit',
  form_name: 'contact_form',
  form_id: 'main-contact'
});

// 3. Lead Generation Events
window.dataLayer.push({
  event: 'generate_lead',
  form_type: 'contact',
  event_category: 'engagement',
  event_label: 'contact_form'
});

// 4. Phone Click Events
window.dataLayer.push({
  event: 'generate_lead',
  method: 'phone',
  phone_number: '+1234567890',
  event_category: 'conversion'
});

// 5. Email Click Events
window.dataLayer.push({
  event: 'generate_lead',
  method: 'email',
  email_address: 'contact@rowthtech.com',
  event_category: 'conversion'
});

// 6. Service Page Views
window.dataLayer.push({
  event: 'view_item',
  item_category: 'service',
  item_name: 'Mobile Development',
  event_category: 'engagement'
});

// 7. Portfolio Views
window.dataLayer.push({
  event: 'view_item',
  item_category: 'portfolio',
  item_name: 'E-commerce App',
  event_category: 'engagement'
});

// 8. Cost Estimation Events
window.dataLayer.push({
  event: 'begin_checkout',
  currency: 'USD',
  value: 15000,
  estimation_type: 'mobile_app',
  event_category: 'conversion'
});

// 9. Career Interactions
window.dataLayer.push({
  event: 'select_content',
  content_type: 'career',
  content_id: 'React Developer',
  action: 'apply_click',
  event_category: 'engagement'
});

// 10. Blog Views
window.dataLayer.push({
  event: 'view_item',
  item_category: 'blog',
  item_name: 'React Best Practices',
  item_id: '/blog/react-best-practices',
  event_category: 'content'
});

// 11. Social Media Clicks
window.dataLayer.push({
  event: 'share',
  method: 'facebook',
  content_type: 'website',
  action: 'click',
  event_category: 'social_engagement'
});

// 12. Web Vitals Events (Automatic)
window.dataLayer.push({
  event: 'web_vitals',
  metric_name: 'LCP',
  metric_value: 2500,
  metric_id: 'v3-1234567890',
  metric_delta: 2500,
  metric_rating: 'good'
});

// 13. Error Tracking
window.dataLayer.push({
  event: 'exception',
  description: 'Form validation error',
  page: '/contact',
  fatal: false
});

// Usage Examples in Components:

// Example 1: Track contact form submission
// import { trackContactForm } from '../utils/analytics';
// trackContactForm('header_contact');

// Example 2: Track service page view
// import { trackServiceView } from '../utils/analytics';
// trackServiceView('Mobile Development');

// Example 3: Track phone click
// import { trackPhoneClick } from '../utils/analytics';
// trackPhoneClick('+1234567890');

// Example 4: Track cost estimation
// import { trackCostEstimation } from '../utils/analytics';
// trackCostEstimation('mobile_app', 15000);