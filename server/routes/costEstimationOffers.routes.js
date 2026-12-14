const { check, query } = require('express-validator');
const costEstimationOffersController = require('../controller/costEstimationOffers.controller');

// Middleware to validate offer creation
const validateOffer = [
    check('minAmount')
        .optional()
        .isFloat({ min: 0 })
        .withMessage('Minimum amount must be a positive number'),
    check('maxAmount')
        .optional()
        .isFloat({ min: 0 })
        .custom((value, { req }) => {
            if (req.body.minAmount !== undefined && parseFloat(value) <= parseFloat(req.body.minAmount)) {
                throw new Error('Maximum amount must be greater than minimum amount');
            }
            return true;
        }),
    check('messages')
        .optional()
        .isArray({ min: 1 })
        .withMessage('If provided, at least one message is required'),
    check('messages.*')
        .optional()
        .trim()
        .notEmpty()
        .withMessage('Message cannot be empty')
];

module.exports = function Route(app) {
    // Get all offers with pagination
    app.get('/api/cost-estimation/offers', 
        costEstimationOffersController.getAllOffers
    );
    
    // Check if an offer exists for a specific amount
    app.get('/api/cost-estimation/offers/check', 
        costEstimationOffersController.checkOffer
    );
    
    // Create a new offer
    app.post('/api/cost-estimation/offers/create', 
        validateOffer, 
        costEstimationOffersController.createOffer
    );
    
    // Update an existing offer
    app.put('/api/cost-estimation/offers/update/:id', 
        validateOffer, 
        costEstimationOffersController.updateOffer
    );

    // Delete an offer
    app.delete('/api/cost-estimation/offers/delete/:id',
        costEstimationOffersController.deleteOffer
    );
};
