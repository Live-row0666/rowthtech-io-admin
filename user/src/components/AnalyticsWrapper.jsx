// Analytics wrapper component for tracking interactions
import React from 'react';
import { 
  trackContactForm, 
  trackPhoneClick, 
  trackEmailClick, 
  trackSocialClick,
  trackServiceView,
  trackPortfolioView,
  trackCareerInteraction,
  trackBlogView,
  trackCostEstimation
} from '../utils/analytics';

// HOC for tracking clicks
export const withAnalytics = (WrappedComponent, trackingConfig) => {
  return React.forwardRef((props, ref) => {
    const handleClick = (event) => {
      // Execute tracking based on config
      if (trackingConfig.type === 'contact_form') {
        trackContactForm(trackingConfig.formType);
      } else if (trackingConfig.type === 'phone') {
        trackPhoneClick(trackingConfig.phoneNumber);
      } else if (trackingConfig.type === 'email') {
        trackEmailClick(trackingConfig.emailAddress);
      } else if (trackingConfig.type === 'social') {
        trackSocialClick(trackingConfig.platform);
      } else if (trackingConfig.type === 'service') {
        trackServiceView(trackingConfig.serviceName);
      } else if (trackingConfig.type === 'portfolio') {
        trackPortfolioView(trackingConfig.portfolioItem);
      } else if (trackingConfig.type === 'career') {
        trackCareerInteraction(trackingConfig.action, trackingConfig.jobTitle);
      } else if (trackingConfig.type === 'blog') {
        trackBlogView(trackingConfig.blogTitle, trackingConfig.blogUrl);
      } else if (trackingConfig.type === 'cost_estimation') {
        trackCostEstimation(trackingConfig.estimationType, trackingConfig.estimatedValue);
      }
      
      // Call original onClick if exists
      if (props.onClick) {
        props.onClick(event);
      }
    };

    return (
      <WrappedComponent
        {...props}
        ref={ref}
        onClick={handleClick}
      />
    );
  });
};

// Utility component for tracking form submissions
export const AnalyticsForm = ({ children, formName, onSubmit, ...props }) => {
  const handleSubmit = (event) => {
    trackContactForm(formName);
    if (onSubmit) {
      onSubmit(event);
    }
  };

  return (
    <form {...props} onSubmit={handleSubmit}>
      {children}
    </form>
  );
};