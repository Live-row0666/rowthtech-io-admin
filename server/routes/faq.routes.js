const faqController = require('../controller/faq.controller');

module.exports = function Route(app) {
  app.post('/api/faq', faqController.createFaq);
  app.get('/api/faq', faqController.getAllFaqs);
  app.get('/api/faq/:id', faqController.getFaqById);
  app.put('/api/faq/:id', faqController.updateFaq);
  app.patch('/api/faq/:id/status', faqController.updateFaqStatus);
  app.delete('/api/faq/:id', faqController.deleteFaq);
};
