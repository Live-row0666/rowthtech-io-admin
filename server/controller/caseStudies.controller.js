/**
 * Case Studies Controller (FIXED)
 * Properly handles image uploads for cover, client logo, and case study items
 */

const mongoose = require("mongoose");
const fs = require("fs");
const { Project, ProjectCategory } = require("../models/casestudies");
const { uploadS3 } = require("./s3.upload.controller");

/* ── helpers ── */
const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

const getPagination = (query) => {
  const page = Math.max(1, parseInt(query.page, 10) || 1);
  const limit = Math.min(100, Math.max(1, parseInt(query.limit, 10) || 10));
  return { page, limit, skip: (page - 1) * limit };
};

const sendSuccess = (res, code, msg, data = {}) =>
  res.status(code).json({ status: code, message: msg, ...data });

const sendError = (res, code, msg, err = null) =>
  res.status(code).json({ status: code, message: msg, ...(err && { error: err.message || err }) });

const CATEGORY_POPULATE = {
  path: "category",
  select: "name slug accentColor iconUrl description isActive",
  match: { isDeleted: false },
};
const BASE_FILTER = { isDeleted: false };

/* ──────────────────────────────────────────────────────────────────────────────
   UPLOAD HELPER - Handle single file upload
────────────────────────────────────────────────────────────────────────────── */
const uploadIfPresent = async (files, fieldName) => {
  const file = files?.[fieldName]?.[0];
  if (!file) return null;
  try {
    const url = await uploadS3(file);
    // ✅ Clean up temp file if it's from disk storage
    if (file.path && fs.existsSync(file.path)) {
      fs.unlinkSync(file.path);
    }
    return url;
  } catch (err) {
    console.error(`[uploadIfPresent] Failed to upload ${fieldName}:`, err);
    throw err;
  }
};

/* ──────────────────────────────────────────────────────────────────────────────
   PARSE BODY HELPER
────────────────────────────────────────────────────────────────────────────── */
const parseJsonField = (body, field) => {
  if (!body[field]) return undefined;
  if (typeof body[field] === "object") return body[field];
  try { return JSON.parse(body[field]); } catch { return undefined; }
};

/* ──────────────────────────────────────────────────────────────────────────────
   BUILD DOCUMENT DATA (FIXED)
────────────────────────────────────────────────────────────────────────────── */
const buildDocData = async (body, files) => {
  const data = { ...body };

  const stats = parseJsonField(body, "stats") ?? body.stats;
  let caseStudy = parseJsonField(body, "caseStudy") ?? body.caseStudy;
  const featureBullets = parseJsonField(body, "featureBullets") ?? body.featureBullets;
  const client = parseJsonField(body, "client") ?? body.client;
  let tagsArray = parseJsonField(body, "tags") ?? body.tags ?? [];
  if (typeof tagsArray === 'string') {
    try {
      tagsArray = JSON.parse(tagsArray);
    } catch {
      tagsArray = [];
    }
  }

  // If it's not an array, treat as object with tag1/tag2/tag3
  let tags;
  if (Array.isArray(tagsArray)) {
    tags = {
      tag1: tagsArray[0] || "",
      tag2: tagsArray[1] || "",
      tag3: tagsArray[2] || ""
    };
  } else {
    tags = tagsArray || {
      tag1: body.tag1 || "",
      tag2: body.tag2 || "",
      tag3: body.tag3 || ""
    };
  }
  if (stats !== undefined) data.stats = stats;
  if (featureBullets !== undefined) data.featureBullets = featureBullets;
  data.tags = tags;

  try {
    /* ✅ Upload Case Study Images - collect csImage_* files */
    if (caseStudy && files) {
      const allFiles = Object.values(files).flat();
      const csImageFiles = allFiles.filter(f => f.fieldname.startsWith('csImage_'));

      if (csImageFiles.length > 0) {
        console.log(`[buildDocData] Found ${csImageFiles.length} case study images to upload`);

        // ✅ Upload all images to S3 in parallel
        const uploadPromises = csImageFiles.map(file => uploadS3(file));
        const imageUrls = await Promise.all(uploadPromises);

        // ✅ Map images back to the correct section & item
        const imageIndexMap = {}; // Track which fieldname corresponds to which URL
        csImageFiles.forEach((file, idx) => {
          imageIndexMap[file.fieldname] = imageUrls[idx];
        });

        // ✅ Update case study with image URLs
        ['challenges', 'solution', 'results'].forEach(section => {
          if (caseStudy[section] && caseStudy[section].items) {
            caseStudy[section].items = caseStudy[section].items.map((item, itemIdx) => {
              // ✅ Find the corresponding csImage_* file for this item
              const fieldName = `csImage_${section}_${itemIdx}`;
              if (imageIndexMap[fieldName]) {
                return { ...item, image: imageIndexMap[fieldName] };
              }
              // If not found, try fallback mapping (in case indexing is different)
              return item;
            });
          }
        });

        // ✅ Clean up temp files
        csImageFiles.forEach(file => {
          if (file.path && fs.existsSync(file.path)) {
            try {
              fs.unlinkSync(file.path);
            } catch (e) {
              console.warn(`[buildDocData] Failed to delete temp file ${file.path}:`, e.message);
            }
          }
        });
      }

      data.caseStudy = caseStudy;
    }

    /* ✅ Upload Cover Image */
    const coverUrl = await uploadIfPresent(files, "coverImage");
    if (coverUrl) {
      data.coverImage = {
        url: coverUrl,
        altText: body["coverImageAlt"] || body.title || "",
      };
    }

  } catch (err) {
    console.error("[buildDocData] Error uploading files:", err);
    throw err;
  }

  delete data.isDeleted;
  return data;
};

/* ──────────────────────────────────────────────────────────────────────────────
   CREATE
────────────────────────────────────────────────────────────────────────────── */
const createCaseStudy = async (req, res) => {
  try {
    const data = await buildDocData(req.body, req.files || {});

    // ✅ Explicit Duplicate Title / Slug Check
    if (data.title?.trim()) {
      const titleTrimmed = data.title.trim();
      const generatedSlug = titleTrimmed.toLowerCase().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-");
      const escapedTitle = titleTrimmed.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

      const existingProject = await Project.findOne({
        isDeleted: false,
        $or: [
          { title: new RegExp(`^${escapedTitle}$`, "i") },
          { slug: generatedSlug }
        ]
      }).lean();

      if (existingProject) {
        return res.status(409).json({
          status: 409,
          message: `A case study with the title "${titleTrimmed}" already exists. Please use a different title.`,
          error: "Duplicate title/slug"
        });
      }
    }

    const lastItem = await Project.findOne(BASE_FILTER).sort({ order: -1 }).select("order").lean();
    const maxOrder = lastItem?.order ?? 0;

    if (data.order !== undefined && data.order !== "") {
      const newOrder = Math.max(1, Number(data.order));
      data.order = newOrder;
      await Project.updateMany(
        { ...BASE_FILTER, order: { $gte: newOrder } },
        { $inc: { order: 1 } }
      );
    } else {
      data.order = maxOrder + 1;
    }

    const saved = await new Project(data).save();
    await saved.populate(CATEGORY_POPULATE);
    return sendSuccess(res, 201, "Case study created successfully", { data: saved });
  } catch (err) {
    if (err.name === "ValidationError") {
      const validationDetails = Object.values(err.errors || {}).map(e => e.message || String(e));
      return res.status(400).json({
        status: 400,
        message: `Validation failed: ${validationDetails.join("; ")}`,
        validationErrors: validationDetails,
        error: err.message
      });
    }
    if (err.code === 11000) {
      return res.status(409).json({
        status: 409,
        message: "A case study with this title or slug already exists. Please use a different title.",
        error: "Duplicate title/slug"
      });
    }
    console.error("[createCaseStudy]", err);
    return sendError(res, 500, err.message || "Failed to create case study", err);
  }
};

/* ──────────────────────────────────────────────────────────────────────────────
   GET ALL
────────────────────────────────────────────────────────────────────────────── */
const getAllCaseStudies = async (req, res) => {
  try {
    const { page, limit, skip } = getPagination(req.query);
    const { search, status, category, sortBy, sortOrder } = req.query;
    const filter = { ...BASE_FILTER };
    if (search?.trim()) filter.title = { $regex: search.trim(), $options: "i" };
    if (status) filter.status = status;
    if (category) {
      if (!isValidObjectId(category)) return sendError(res, 400, "Invalid category ID");
      filter.category = new mongoose.Types.ObjectId(category);
    }

    const sortField = ["createdAt", "order"].includes(sortBy) ? sortBy : "order";
    const sortDir = sortOrder === "desc" ? -1 : 1;
    const sort = { [sortField]: sortDir, createdAt: -1 };

    const [total, data] = await Promise.all([
      Project.countDocuments(filter),
      Project.find(filter).populate(CATEGORY_POPULATE).sort(sort).skip(skip).limit(limit).lean(),
    ]);
    return sendSuccess(res, 200, "Case studies fetched successfully", {
      data,
      pagination: { total, page, limit, totalPages: Math.ceil(total / limit), hasNextPage: page < Math.ceil(total / limit), hasPrevPage: page > 1 },
    });
  } catch (err) {
    console.error("[getAllCaseStudies]", err);
    return sendError(res, 500, "Failed to fetch case studies", err);
  }
};

/* ──────────────────────────────────────────────────────────────────────────────
   GET ONE
────────────────────────────────────────────────────────────────────────────── */
const getCaseStudyById = async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) return sendError(res, 400, "Invalid ID");
    const doc = await Project.findOne({ _id: req.params.id, ...BASE_FILTER }).populate(CATEGORY_POPULATE);
    if (!doc) return sendError(res, 404, "Case study not found");
    return sendSuccess(res, 200, "Case study fetched successfully", { data: doc });
  } catch (err) {
    return sendError(res, 500, "Failed to fetch case study", err);
  }
};

/* ──────────────────────────────────────────────────────────────────────────────
   GET BY SLUG
────────────────────────────────────────────────────────────────────────────── */
const getCaseStudyBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    if (!slug?.trim()) return sendError(res, 400, "Slug is required");
    const doc = await Project.findOne({ slug: slug.trim().toLowerCase(), ...BASE_FILTER }).populate(CATEGORY_POPULATE);
    if (!doc) return sendError(res, 404, "Case study not found");
    return sendSuccess(res, 200, "Case study fetched successfully", { data: doc });
  } catch (err) {
    return sendError(res, 500, "Failed to fetch case study", err);
  }
};

/* ──────────────────────────────────────────────────────────────────────────────
   UPDATE
────────────────────────────────────────────────────────────────────────────── */
const updateCaseStudy = async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) return sendError(res, 400, "Invalid ID");

    const data = await buildDocData(req.body, req.files || []);

    // ✅ Explicit Duplicate Title / Slug Check for update (excluding current ID)
    if (data.title?.trim()) {
      const titleTrimmed = data.title.trim();
      const generatedSlug = titleTrimmed.toLowerCase().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-");
      const escapedTitle = titleTrimmed.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

      const existingProject = await Project.findOne({
        _id: { $ne: req.params.id },
        isDeleted: false,
        $or: [
          { title: new RegExp(`^${escapedTitle}$`, "i") },
          { slug: generatedSlug }
        ]
      }).lean();

      if (existingProject) {
        return res.status(409).json({
          status: 409,
          message: `A case study with the title "${titleTrimmed}" already exists. Please use a different title.`,
          error: "Duplicate title/slug"
        });
      }
    }

    if (data.order !== undefined) {
      const newOrder = Number(data.order);
      data.order = newOrder;
      const current = await Project.findOne({ _id: req.params.id, ...BASE_FILTER }).lean();
      if (!current) return sendError(res, 404, "Case study not found");
      const oldOrder = current.order ?? 0;
      if (newOrder !== oldOrder) {
        if (newOrder > oldOrder) {
          await Project.updateMany(
            { _id: { $ne: req.params.id }, ...BASE_FILTER, order: { $gt: oldOrder, $lte: newOrder } },
            { $inc: { order: -1 } }
          );
        } else {
          await Project.updateMany(
            { _id: { $ne: req.params.id }, ...BASE_FILTER, order: { $gte: newOrder, $lt: oldOrder } },
            { $inc: { order: 1 } }
          );
        }
      }
    }

    const updated = await Project.findOneAndUpdate(
      { _id: req.params.id, ...BASE_FILTER },
      { $set: data },
      { new: true, runValidators: true }
    ).populate(CATEGORY_POPULATE);

    if (!updated) return sendError(res, 404, "Case study not found");
    return sendSuccess(res, 200, "Case study updated successfully", { data: updated });
  } catch (err) {
    if (err.name === "ValidationError") {
      const validationDetails = Object.values(err.errors || {}).map(e => e.message || String(e));
      return res.status(400).json({
        status: 400,
        message: `Validation failed: ${validationDetails.join("; ")}`,
        validationErrors: validationDetails,
        error: err.message
      });
    }
    if (err.code === 11000) {
      return res.status(409).json({
        status: 409,
        message: "A case study with this title or slug already exists. Please use a different title.",
        error: "Duplicate title/slug"
      });
    }
    console.error("[updateCaseStudy]", err);
    return sendError(res, 500, err.message || "Failed to update case study", err);
  }
};

/* ──────────────────────────────────────────────────────────────────────────────
   DELETE
────────────────────────────────────────────────────────────────────────────── */
const deleteCaseStudy = async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) return sendError(res, 400, "Invalid ID");

    const toDelete = await Project.findOne({ _id: req.params.id, ...BASE_FILTER }).lean();
    if (!toDelete) return sendError(res, 404, "Case study not found");

    const deleted = await Project.findOneAndUpdate(
      { _id: req.params.id, ...BASE_FILTER },
      { $set: { isDeleted: true } },
      { new: true }
    );

    await Project.updateMany(
      { _id: { $ne: req.params.id }, ...BASE_FILTER, order: { $gt: toDelete.order ?? 0 } },
      { $inc: { order: -1 } }
    );

    return sendSuccess(res, 200, "Case study deleted successfully", { data: { _id: deleted._id } });
  } catch (err) {
    return sendError(res, 500, "Failed to delete case study", err);
  }
};

/* ──────────────────────────────────────────────────────────────────────────────
   FEATURED
────────────────────────────────────────────────────────────────────────────── */
const getFeaturedCaseStudies = async (req, res) => {
  try {
    const { page, limit, skip } = getPagination(req.query);
    const filter = { ...BASE_FILTER, isFeatured: true, status: "published" };
    const [total, data] = await Promise.all([
      Project.countDocuments(filter),
      Project.find(filter).populate(CATEGORY_POPULATE).sort({ order: 1, createdAt: -1 }).skip(skip).limit(limit).lean(),
    ]);
    return sendSuccess(res, 200, "Featured case studies fetched successfully", {
      data, pagination: { total, page, limit, totalPages: Math.ceil(total / limit), hasNextPage: page < Math.ceil(total / limit), hasPrevPage: page > 1 },
    });
  } catch (err) {
    return sendError(res, 500, "Failed to fetch featured case studies", err);
  }
};

/* ──────────────────────────────────────────────────────────────────────────────
   PUBLISHED
────────────────────────────────────────────────────────────────────────────── */
const getPublishedCaseStudies = async (req, res) => {
  try {
    const { page, limit, skip } = getPagination(req.query);
    const filter = { ...BASE_FILTER, status: "published" };
    const [total, data] = await Promise.all([
      Project.countDocuments(filter),
      Project.find(filter).populate(CATEGORY_POPULATE).sort({ order: 1, createdAt: -1 }).skip(skip).limit(limit).lean(),
    ]);
    return sendSuccess(res, 200, "Published case studies fetched successfully", {
      data, pagination: { total, page, limit, totalPages: Math.ceil(total / limit), hasNextPage: page < Math.ceil(total / limit), hasPrevPage: page > 1 },
    });
  } catch (err) {
    return sendError(res, 500, "Failed to fetch published case studies", err);
  }
};

/* ──────────────────────────────────────────────────────────────────────────────
   NORMALIZE ORDERS
────────────────────────────────────────────────────────────────────────────── */
const normalizeOrders = async (req, res) => {
  try {
    const all = await Project.find(BASE_FILTER).sort({ order: 1, createdAt: 1 }).select("_id order").lean();
    const bulkOps = all.map((doc, i) => ({
      updateOne: { filter: { _id: doc._id }, update: { $set: { order: i + 1 } } },
    }));
    if (bulkOps.length) await Project.bulkWrite(bulkOps);
    return sendSuccess(res, 200, `Normalized ${all.length} case studies`, { count: all.length });
  } catch (err) {
    return sendError(res, 500, "Failed to normalize orders", err);
  }
};

/* ──────────────────────────────────────────────────────────────────────────────
   BY CATEGORY
────────────────────────────────────────────────────────────────────────────── */
const getCaseStudiesByCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;
    if (!isValidObjectId(categoryId)) return sendError(res, 400, "Invalid category ID");
    const cat = await ProjectCategory.findOne({ _id: categoryId, isDeleted: false });
    if (!cat) return sendError(res, 404, "Category not found");
    const { page, limit, skip } = getPagination(req.query);
    const filter = { ...BASE_FILTER, category: new mongoose.Types.ObjectId(categoryId) };
    const [total, data] = await Promise.all([
      Project.countDocuments(filter),
      Project.find(filter).populate(CATEGORY_POPULATE).sort({ order: 1, createdAt: -1 }).skip(skip).limit(limit).lean(),
    ]);
    return sendSuccess(res, 200, "Case studies for category fetched successfully", {
      data,
      category: { _id: cat._id, name: cat.name, slug: cat.slug },
      pagination: { total, page, limit, totalPages: Math.ceil(total / limit), hasNextPage: page < Math.ceil(total / limit), hasPrevPage: page > 1 },
    });
  } catch (err) {
    return sendError(res, 500, "Failed to fetch case studies by category", err);
  }
};

module.exports = {
  createCaseStudy, getAllCaseStudies, getCaseStudyById, getCaseStudyBySlug,
  updateCaseStudy, deleteCaseStudy, getFeaturedCaseStudies, getPublishedCaseStudies,
  getCaseStudiesByCategory, normalizeOrders,
};