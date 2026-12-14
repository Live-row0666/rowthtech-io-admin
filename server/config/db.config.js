require('./env.config');
const mongoose = require('mongoose');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/growthtech';

mongoose.set('strictQuery', false);

mongoose.connect(MONGO_URI, {
    serverSelectionTimeoutMS: 5000,
})
    .then(() => {
        console.log('[DB] Connected to MongoDB database successfully!');
    })
    .catch((err) => {
        console.error('[DB] MongoDB Connection failed:', err.message);
    });

module.exports = mongoose;
