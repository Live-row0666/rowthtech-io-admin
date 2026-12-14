const costEstimationHeadingController = require('../controller/costEstimationHeading.controller');

module.exports = function Route(app) {
  // Create a new heading
  app.post('/api/cost-estimation-headings', costEstimationHeadingController.create);

  // Create multiple headings
  // app.post('/api/cost-estimation-headings/multiple', costEstimationHeadingController.createMultiple);

  // Get all headings
  app.get('/api/cost-estimation-headings', costEstimationHeadingController.findAll);

  // Reorder headings - This needs to come before the :id routes
  app.put('/api/cost-estimation-headings/reorder', costEstimationHeadingController.reorderHeadings);

  // Get app sizes (labels under the App Size heading) - must be before /:id
  app.get('/api/cost-estimation/app-sizes', costEstimationHeadingController.getAppSizes);

  // Get a single heading by ID
  app.get('/api/cost-estimation-headings/:id', costEstimationHeadingController.findOne);

  // Update a heading
  app.put('/api/cost-estimation-headings/:id', costEstimationHeadingController.update);

  // Delete a heading
  app.delete('/api/cost-estimation-headings/:id', costEstimationHeadingController.delete);
};