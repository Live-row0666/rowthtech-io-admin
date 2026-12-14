const mongoose = require('mongoose');
const { Schema } = mongoose;

const costEstimationOffersSchema = new Schema({
    minAmount: {
        type: Number,
        required: true,
        default: 0
    },
    maxAmount: {
        type: Number,
        required: true
    },
    messages: [{
        type: String,
        required: true,
        trim: true
    }],
    isActive: {
        type: Boolean,
        default: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

// Create a compound index for min and max amount
costEstimationOffersSchema.index({ minAmount: 1, maxAmount: 1 });

// Add a pre-save hook to update the updatedAt field
costEstimationOffersSchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});

const CostEstimationOffers = mongoose.model('CostEstimationOffers', costEstimationOffersSchema);

module.exports = CostEstimationOffers;
