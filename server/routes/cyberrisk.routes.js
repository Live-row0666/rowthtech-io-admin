const cyberriskController = require('../controller/cyberrisk.controller');

module.exports = function Route(app) {
  app.post('/api/scan', cyberriskController.runScan);
  app.post('/api/notify', cyberriskController.notifyExpert);
  app.get('/api/scans', cyberriskController.getScans);
};
