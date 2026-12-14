const mongoose = require('mongoose');
const {Schema} = mongoose;

const costEstimationSchema = new Schema({
    name:{
        type: String,
        required: true,
        trim: true
    },
    message:{
        type: String,
        trim: true
    },
    isActive:{
        type: Boolean,
        default: true
    },
    cost:{
        type: Number,
        required: true,
        min: 0
    }
},{timestamps: true});

const costEstimationOffers = mongoose.model('costEstimationOffers', costEstimationSchema);

module.exports = {costEstimationOffers};
