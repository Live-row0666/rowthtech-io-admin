const Author = require("../models/author.model");
const SeoBlog = require("../models/seo-blog.model");
const { uploadS3 } = require("./s3.upload.controller");

const getPagination = (query) => {
  const page = Math.max(1, parseInt(query.page, 10) || 1);
  const limit = Math.min(100, Math.max(1, parseInt(query.limit, 10) || 10));
  return { page, limit, skip: (page - 1) * limit };
};

const validateAuthorFields = (name, description) => {
  if (!name || !name.trim()) return "Name is required";
  if (name.trim().length < 2) return "Name must be at least 2 characters";
  if (!description || !description.trim()) return "Description is required";
  if (description.trim().length < 3) return "Description must be at least 3 characters";
  return null;
};

// Basic LinkedIn URL check — optional field, but rejects junk input.
const validateLinkedinUrl = (linkedin) => {
  if (!linkedin || !linkedin.trim()) return null;
  try {
    const url = new URL(linkedin.trim());
    if (!/^https?:$/.test(url.protocol)) {
      return "LinkedIn URL must start with http:// or https://";
    }
    if (!/linkedin\.com$/i.test(url.hostname.replace(/^www\./, "")) && !/\.linkedin\.com$/i.test(url.hostname)) {
      return "Please enter a valid LinkedIn URL";
    }
    return null;
  } catch {
    return "Please enter a valid LinkedIn URL";
  }
};

const getAllAuthors = async (req, res) => {
  try {
    const { page, limit, skip } = getPagination(req.query);
    const query = {};

    if (req.query.isActive === "true") query.isActive = true;
    if (req.query.isActive === "false") query.isActive = false;

    const [authors, totalItems] = await Promise.all([
      Author.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      Author.countDocuments(query),
    ]);

    res.status(200).json({
      status: 200,
      response: authors,
      totalItems,
      totalPages: Math.ceil(totalItems / limit),
      currentPage: page,
    });
  } catch (error) {
    res.status(500).json({ status: 500, message: error.message });
  }
};

const getAuthorById = async (req, res) => {
  try {
    const author = await Author.findById(req.params.id).lean();
    if (!author) {
      return res.status(404).json({ status: 404, message: "Author not found" });
    }
    res.status(200).json({ status: 200, response: author });
  } catch (error) {
    res.status(500).json({ status: 500, message: error.message });
  }
};

const createAuthor = async (req, res) => {
  try {
    const { name, description, linkedin } = req.body;

    const validationError = validateAuthorFields(name, description);
    if (validationError) {
      return res.status(400).json({ status: 400, message: validationError });
    }

    const linkedinError = validateLinkedinUrl(linkedin);
    if (linkedinError) {
      return res.status(400).json({ status: 400, message: linkedinError });
    }

    const imageFile = req.files?.image?.[0];
    if (!imageFile) {
      return res.status(400).json({ status: 400, message: "Profile image is required" });
    }

    const imageUrl = await uploadS3(imageFile);

    const author = await Author.create({
      name: name.trim(),
      description: description.trim(),
      image: imageUrl,
      linkedin: linkedin ? linkedin.trim() : "",
    });

    res.status(201).json({
      status: 201,
      message: "Author created successfully",
      response: author,
    });
  } catch (error) {
    res.status(500).json({ status: 500, message: error.message });
  }
};

const updateAuthor = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, linkedin } = req.body;

    const existing = await Author.findById(id);
    if (!existing) {
      return res.status(404).json({ status: 404, message: "Author not found" });
    }

    const validationError = validateAuthorFields(name, description);
    if (validationError) {
      return res.status(400).json({ status: 400, message: validationError });
    }

    const linkedinError = validateLinkedinUrl(linkedin);
    if (linkedinError) {
      return res.status(400).json({ status: 400, message: linkedinError });
    }

    const updateData = {
      name: name.trim(),
      description: description.trim(),
      linkedin: linkedin ? linkedin.trim() : "",
    };

    const imageFile = req.files?.image?.[0];
    if (imageFile) {
      updateData.image = await uploadS3(imageFile);
    }

    const author = await Author.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      status: 200,
      message: "Author updated successfully",
      response: author,
    });
  } catch (error) {
    res.status(500).json({ status: 500, message: error.message });
  }
};

const deleteAuthor = async (req, res) => {
  try {
    const { id } = req.params;

    const existing = await Author.findById(id);
    if (!existing) {
      return res.status(404).json({ status: 404, message: "Author not found" });
    }

    const blogsUsingAuthor = await SeoBlog.countDocuments({ author: id });
    if (blogsUsingAuthor > 0) {
      return res.status(400).json({
        status: 400,
        message: "Cannot delete author linked to existing blogs",
      });
    }

    await Author.findByIdAndDelete(id);
    res.status(200).json({ status: 200, message: "Author deleted successfully" });
  } catch (error) {
    res.status(500).json({ status: 500, message: error.message });
  }
};

module.exports = {
  getAllAuthors,
  getAuthorById,
  createAuthor,
  updateAuthor,
  deleteAuthor,
};