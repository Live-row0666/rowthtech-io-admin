const { ProjectCategory } = require("../models/casestudies");

const sendSuccess = (res, code, message, data = {}) =>
  res.status(code).json({ status: code, message, ...data });

const sendError = (res, code, message, error = null) =>
  res.status(code).json({
    status: code,
    message,
    ...(error && { error: error.message || error }),
  });

/* ── CREATE ── */
const createCaseStudyCategory = async (req, res) => {
  try {
    const category = new ProjectCategory(req.body);
    const saved = await category.save();
    return sendSuccess(res, 201, "Category created successfully", { data: saved });
  } catch (err) {
    if (err.name === "ValidationError")
      return sendError(res, 400, "Validation failed", err);
    if (err.code === 11000)
      return sendError(res, 409, "A category with this name already exists", err);
    console.error("[createCaseStudyCategory]", err);
    return sendError(res, 500, "Failed to create category", err);
  }
};

/* ── GET ALL ── */
const getAllCaseStudyCategories = async (req, res) => {
  try {
    const filter = { isDeleted: false };
    if (req.query.isActive !== undefined) filter.isActive = req.query.isActive === "true";
    const categories = await ProjectCategory.find(filter).sort({ order: 1, name: 1 }).lean();
    return sendSuccess(res, 200, "Categories fetched successfully", { data: categories });
  } catch (err) {
    console.error("[getAllCaseStudyCategories]", err);
    return sendError(res, 500, "Failed to fetch categories", err);
  }
};

/* ── GET ONE ── */
const getCaseStudyCategoryById = async (req, res) => {
  try {
    const category = await ProjectCategory.findOne({ _id: req.params.id, isDeleted: false });
    if (!category) return sendError(res, 404, "Category not found");
    return sendSuccess(res, 200, "Category fetched successfully", { data: category });
  } catch (err) {
    console.error("[getCaseStudyCategoryById]", err);
    return sendError(res, 500, "Failed to fetch category", err);
  }
};

/* ── UPDATE ── */
const updateCaseStudy = async (req, res) => {
  try {
    delete req.body.isDeleted;
    delete req.body._id;
    delete req.body.createdAt;
    delete req.body.updatedAt;

    const updated = await ProjectCategory.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false },
      { $set: req.body },
      { new: true, runValidators: true, context: "query" }
    );

    if (!updated) return sendError(res, 404, "Category not found");
    return sendSuccess(res, 200, "Category updated successfully", { data: updated });
  } catch (err) {
    if (err.name === "ValidationError")
      return sendError(res, 400, "Validation failed", err);
    if (err.code === 11000)
      return sendError(res, 409, "A category with this name already exists", err);
    console.error("[updateCaseStudy]", err);
    return sendError(res, 500, "Failed to update category", err);
  }
};

/* ── SOFT DELETE ── */
const deleteCaseStudy = async (req, res) => {
  try {
    const deleted = await ProjectCategory.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false },
      { $set: { isDeleted: true } },
      { new: true }
    );
    if (!deleted) return sendError(res, 404, "Category not found");
    return sendSuccess(res, 200, "Category deleted successfully", { data: { _id: deleted._id } });
  } catch (err) {
    console.error("[deleteCaseStudy]", err);
    return sendError(res, 500, "Failed to delete category", err);
  }
};

module.exports = {
  createCaseStudyCategory,
  getAllCaseStudyCategories,
  getCaseStudyCategoryById,
  updateCaseStudy,
  deleteCaseStudy,
};