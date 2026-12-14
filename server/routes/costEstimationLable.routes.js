const labelController = require('../controller/costEstimationLable.controller');

module.exports = function Route(app) {
  // Create multiple labels
  app.post('/api/cost-estimation-labels', labelController.createMultiple);
  // Get all labels
  app.get('/api/cost-estimation-labels', labelController.findAll);
  // Get a single label by ID
  app.get('/api/cost-estimation-labels/:id', labelController.findOne);
  // Update a label
  app.put('/api/cost-estimation-labels/:id', labelController.update);
  // Delete a label
  app.delete('/api/cost-estimation-labels/:id', labelController.delete);
  // Get labels grouped by heading
  app.get('/api/cost-estimation-labels-grouped', labelController.getGroupedByHeading);
  // Calculate total cost of selected labels
  app.post('/api/cost-estimation/calculateTotalCostAndHours', labelController.calculateTotalCostAndHours);
  // Save user's selection of headings and labels
  app.post('/api/cost-estimation/selections', labelController.saveSelections);
  // Capture a lead when user reveals quote mid-wizard (no user email sent)
  app.post('/api/cost-estimation/lead', labelController.saveLead);
};
