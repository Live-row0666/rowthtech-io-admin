const faqTypeController = require('../controller/faqType.controller');

module.exports = function Route(app) {
  app.post('/api/faqType', faqTypeController.createFaqType);
  app.get('/api/faqType', faqTypeController.getAllFaqTypes);
  app.get('/api/faqType/:id', faqTypeController.getFaqTypeById);
  app.put('/api/faqType/:id', faqTypeController.updateFaqType);
  app.patch('/api/faqType/:id/status', faqTypeController.updateFaqTypeStatus);
  app.delete('/api/faqType/:id', faqTypeController.deleteFaqType);
};
