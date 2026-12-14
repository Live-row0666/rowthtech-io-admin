const FaqCategory = require('../models/faqCategory.model');
const FAQ = require('../models/faq.model');

const validateCategoryName = (name) => {
  const words = name.trim().split(/\s+/);
  if (words.length > 2) return 'Category name can have max 2 words.';
  for (const word of words) {
    if (word.length > 12) return `Each word must be max 12 characters. "${word}" is too long.`;
  }
  return null;
};

const createFaqCategory = async (req, res) => {
  try {
    const { name, description } = req.body;
    if (!name?.trim()) return res.status(400).json({ message: 'Name is required' });
    const nameError = validateCategoryName(name);
    if (nameError) return res.status(400).json({ message: nameError });
    const exists = await FaqCategory.findOne({ name: { $regex: new RegExp(`^${name.trim()}$`, 'i') } });
    if (exists) return res.status(202).json({ message: 'Category already exists', faqCategory: exists });
    const faqCategory = await new FaqCategory({ name: name.trim(), description }).save();
    res.status(201).json({ message: 'FAQ Category created successfully', faqCategory });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getAllFaqCategories = async (req, res) => {
  try {
    const allCategories = await FaqCategory.find().lean();
    // get usage count per category name from FAQ collection
    const usageCounts = await FAQ.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } }
    ]);
    const countMap = {};
    usageCounts.forEach(({ _id, count }) => { if (_id) countMap[_id.toLowerCase()] = count; });
    // attach count and sort by most used
    const sorted = allCategories
      .map((cat) => ({ ...cat, usageCount: countMap[cat.name.toLowerCase()] || 0 }))
      .sort((a, b) => b.usageCount - a.usageCount);
    res.status(200).json({ status: 200, response: sorted });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateFaqCategory = async (req, res) => {
  try {
    const { name, description } = req.body;
    const updated = await FaqCategory.findByIdAndUpdate(req.params.id, { name, description }, { new: true });
    if (!updated) return res.status(404).json({ message: 'FAQ Category not found' });
    res.status(200).json({ message: 'FAQ Category updated successfully', faqCategory: updated });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deleteFaqCategory = async (req, res) => {
  try {
    const deleted = await FaqCategory.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'FAQ Category not found' });
    res.status(200).json({ message: 'FAQ Category deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { createFaqCategory, getAllFaqCategories, updateFaqCategory, deleteFaqCategory };
