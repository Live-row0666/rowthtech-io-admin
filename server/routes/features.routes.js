const featureController = require('../controller/features.controller');
module.exports = function Route(app) {
    // Create multiple labels
    app.post('/api/create-feature', featureController.createFeature);
    app.get('/api/create-feature/findAll', featureController.findAll);
    app.put('/api/create-feature/:id', featureController.update);
    app.delete('/api/create-feature/:id', featureController.delete);
    app.get('/api/create-feature/:featureId', featureController.labelFeatures);

};
