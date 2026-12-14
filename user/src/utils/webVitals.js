// Web Vitals tracking for GA4
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals';

// Send Web Vitals to GA4 via GTM
const sendToGTM = (metric) => {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'web_vitals',
    metric_name: metric.name,
    metric_value: Math.round(metric.name === 'CLS' ? metric.value * 1000 : metric.value),
    metric_id: metric.id,
    metric_delta: metric.delta,
    metric_rating: metric.rating
  });
};

// Initialize Web Vitals tracking
export const initWebVitals = () => {
  getCLS(sendToGTM);
  getFID(sendToGTM);
  getFCP(sendToGTM);
  getLCP(sendToGTM);
  getTTFB(sendToGTM);
};