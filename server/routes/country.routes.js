const countryController = require('../controller/country.controller');

module.exports = function Route(app) {
    // app.get('/fetch', countryController.fetchAndStoreCountries);
    app.get('/all', countryController.getAllCountries);
};

