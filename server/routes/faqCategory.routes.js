const faqCategoryController = require('../controller/faqCategory.controller');

module.exports = function Route(app) {
  app.post('/api/faq-category', faqCategoryController.createFaqCategory);
  app.get('/api/faq-category', faqCategoryController.getAllFaqCategories);
  app.put('/api/faq-category/:id', faqCategoryController.updateFaqCategory);
  app.delete('/api/faq-category/:id', faqCategoryController.deleteFaqCategory);
};
