const FaqType = require('../models/faqType.model');

const createFaqType = async (req, res) => {
  try {
    const { name, description } = req.body;
    const exists = await FaqType.findOne({ name: { $regex: new RegExp(name, 'i') } });
    if (exists) return res.status(202).json({ message: 'FaqType already exists' });
    const faqType = await new FaqType({ name, description }).save();
    res.status(201).json({ message: 'FaqType created successfully', faqType });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getAllFaqTypes = async (req, res) => {
  try {
    const { page = 1, limit = 10, status } = req.query;
    const skip = (page - 1) * limit;
    const query = status !== undefined ? { status: status === 'true' } : {};
    const [faqTypes, totalItems] = await Promise.all([
      FaqType.find(query).sort({ createdAt: 1 }).skip(skip).limit(limit),
      FaqType.countDocuments(query)
    ]);
    res.status(200).json({ status: 200, response: faqTypes, totalItems, totalPages: Math.ceil(totalItems / limit), currentPage: page });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getFaqTypeById = async (req, res) => {
  try {
    const faqType = await FaqType.findById(req.params.id);
    if (!faqType) return res.status(404).json({ message: 'FaqType not found' });
    res.status(200).json({ faqType });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateFaqType = async (req, res) => {
  try {
    const { name, description } = req.body;
    const updated = await FaqType.findByIdAndUpdate(req.params.id, { name, description }, { new: true });
    if (!updated) return res.status(404).json({ message: 'FaqType not found' });
    res.status(200).json({ message: 'FaqType updated successfully', faqType: updated });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateFaqTypeStatus = async (req, res) => {
  try {
    const updated = await FaqType.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    if (!updated) return res.status(404).json({ message: 'FaqType not found' });
    res.status(200).json({ message: 'FaqType status updated', faqType: updated });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deleteFaqType = async (req, res) => {
  try {
    const deleted = await FaqType.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'FaqType not found' });
    res.status(200).json({ message: 'FaqType deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { createFaqType, getAllFaqTypes, getFaqTypeById, updateFaqType, updateFaqTypeStatus, deleteFaqType };
