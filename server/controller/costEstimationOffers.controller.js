const CostEstimationOffers = require('../models/costEstimationOffers.model');
const { validationResult } = require('express-validator');

// Check if an offer exists for a given amount
exports.checkOffer = async (req, res) => {
    try {
      const { amount } = req.query;
  
      if (!amount || isNaN(amount)) {
        return res.status(400).json({
          success: false,
          message: 'Please provide a valid amount'
        });
      }
  
      const numericAmount = parseFloat(amount);
  
      // Find all active offers where minAmount is less than or equal to the amount
      const offers = await CostEstimationOffers.find({
        minAmount: { $lte: numericAmount },
        // maxAmount: { $gte: numericAmount },
        isActive: true
      });
  
      if (!offers || offers.length === 0) {
        return res.status(200).json({
          success: true,
          hasOffer: false,
          message: 'No offers available for this amount'
        });
      }
  
      // Map offers to send minimal data
      const formattedOffers = offers.map(offer => ({
        offerId: offer._id,
        minAmount: offer.minAmount,
        maxAmount: offer.maxAmount,
        messages: offer.messages || []
      }));
  
      res.status(200).json({
        success: true,
        hasOffer: true,
        data: {
          amount: numericAmount,
          offers: formattedOffers
        }
      });
  
    } catch (error) {
      console.error('Error checking offers:', error);
      res.status(500).json({
        success: false,
        message: 'Server error',
        error: error.message
      });
    }
  };
  
// Create a new offer
exports.createOffer = async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ 
                success: false,
                errors: errors.array() 
            });
        }
        const { minAmount, maxAmount, messages, isActive = true } = req.body;
        // Validate messages is an array with at least one item
        if (!Array.isArray(messages) || messages.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'At least one message is required'
            });
        }
        // Check for overlapping offers
        const overlappingOffer = await CostEstimationOffers.findOne({
            $or: [
                { minAmount: { $lte: maxAmount, $gte: minAmount } },
                { maxAmount: { $gte: minAmount, $lte: maxAmount } },
                { 
                    $and: [
                        { minAmount: { $lte: minAmount } },
                        { maxAmount: { $gte: maxAmount } }
                    ]
                }
            ],
            isActive: true
        });
        if (overlappingOffer) {
            return res.status(400).json({
                success: false,
                message: 'This amount range overlaps with an existing active offer'
            });
        }
        const newOffer = new CostEstimationOffers({
            minAmount,
            maxAmount,
            messages: messages.filter(msg => msg.trim().length > 0), 
            isActive
        });
        await newOffer.save();
        res.status(201).json({
            success: true,
            message: 'Offer created successfully',
            data: newOffer
        });
    } catch (error) {
        console.error('Error creating offer:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};

// Get all offers
exports.getAllOffers = async (req, res) => {
    try {
        // Parse query parameters with defaults
        const page = parseInt(req.query.page, 10) || 1;
        const limit = parseInt(req.query.limit, 10) || 10;
       const isActive = req.query.isActive ? req.query.isActive === 'true' : undefined;
       const skip = (page - 1) * limit;

        // Build query
        const query = {};
        if (typeof isActive === 'boolean') {
            query.isActive = isActive;
        }
        const totalRecords = await CostEstimationOffers.countDocuments(query);
        const totalPages = Math.ceil(totalRecords / limit);
        // Execute query with pagination
        const offers = await CostEstimationOffers.find(query)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit)
            .select('-__v');

        res.status(200).json({
            data: offers,
            success: true,
            totalRecords,
            totalPages,
            currentPage: page,
            limit,
        });

    } catch (error) {
        console.error('Error fetching offers:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};

// Update an offer
exports.updateOffer = async (req, res) => {
    try {
        // Validate request body
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errors.array(),
                message: 'Validation failed. Please check your input.'
            });
        }

        const { id } = req.params;
        const { minAmount, maxAmount, messages, isActive } = req.body;

        // Check if the offer exists
        const existingOffer = await CostEstimationOffers.findById(id);
        if (!existingOffer) {
            return res.status(404).json({
                success: false,
                message: 'Offer not found'
            });
        }
        // Check for overlapping amount ranges with other offers
        if (minAmount !== undefined || maxAmount !== undefined) {
            const query = {
                _id: { $ne: id }, // Exclude current offer
                $or: [
                    { minAmount: { $lte: maxAmount ?? existingOffer.maxAmount, $gte: minAmount ?? existingOffer.minAmount } },
                    { maxAmount: { $gte: minAmount ?? existingOffer.minAmount, $lte: maxAmount ?? existingOffer.maxAmount } },
                    { 
                        $and: [
                            { minAmount: { $lte: minAmount ?? existingOffer.minAmount } },
                            { maxAmount: { $gte: maxAmount ?? existingOffer.maxAmount } }
                        ]
                    }
                ]
            };
            const overlappingOffer = await CostEstimationOffers.findOne(query);
            if (overlappingOffer) {
                return res.status(400).json({
                    success: false,
                    message: 'This amount range overlaps with an existing offer',
                    status: 400
                });
            }
        }

        // Prepare update object with only provided fields
        const updateData = { updatedAt: Date.now() };
        if (minAmount !== undefined) updateData.minAmount = minAmount;
        if (maxAmount !== undefined) updateData.maxAmount = maxAmount;
        if (messages !== undefined) updateData.messages = messages;
        if (isActive !== undefined) updateData.isActive = isActive;

        // Update the offer
        const updatedOffer = await CostEstimationOffers.findByIdAndUpdate(
            id,
            { $set: updateData },
            { new: true, runValidators: true }
        );
        res.status(200).json({
            success: true,
            message: 'Offer updated successfully',
            data: updatedOffer
        });
    } catch (error) {
        console.error('Error updating offer:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update offer',
            error: error.message
        });
    }
};

// Delete an offer
exports.deleteOffer = async (req, res) => {
    try {
        const { id } = req.params;

        // Check if the offer exists
        const existingOffer = await CostEstimationOffers.findById(id);
        if (!existingOffer) {
            return res.status(404).json({
                success: false,
                message: 'Offer not found',
                status: 404
            });
        }
        // Delete the offer
        await CostEstimationOffers.findByIdAndDelete(id);

        res.status(200).json({
            status: 200,
            success: true,
            message: 'Offer deleted successfully',
            data: {
                _id: id,
                deleted: true
            }
        });
    } catch (error) {
        console.error('Error deleting offer:', error);
        res.status(500).json({
            status: 500,
            success: false,
            message: 'Failed to delete offer',
            error: error.message
        });
    }
};