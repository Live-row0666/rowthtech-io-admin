const BlogModel = require("../models/blog.model");
const CategoryModel = require("../models/category.model")
const s3upload = require("../controller/s3.upload.controller");
const mongoose = require("mongoose");


const createBlog = async (req, res) => {
  try {
    const imageUrl = req.files['image'] ? await s3upload.uploadS3(req.files['image'][0]) : null;
    const imageSmallUrl = req.files['imageSmall'] ? await s3upload.uploadS3(req.files['imageSmall'][0]) : null;

    const blog = await BlogModel.create({
      ...req.body,
      image: imageUrl,
      imageSmall: imageSmallUrl
    });

    const populatedBlog = await BlogModel.findById(blog._id)
      .populate("categoryId")
      .populate("author");

    res.status(200).json({ status: 200, message: "Blog added successfully", response: populatedBlog });
  } catch (error) {
    console.error("Error creating blog:", error);
    res.status(500).json({ status: 500, message: "Internal server error" });
  }
};

const updateBlog = async (req, res) => {
  try {
    const { id } = req.params;
    let data = req.body;

    if (req.files && req.files['image']) {
      const image = await s3upload.uploadS3(req.files['image'][0]);
      data.image = image;
    }

    if (req.files && req.files['imageSmall']) {
      const imageSmall = await s3upload.uploadS3(req.files['imageSmall'][0]);
      data.imageSmall = imageSmall;
    }

    const updatedBlog = await BlogModel.findByIdAndUpdate(id, data, { new: true, runValidators: true })
      .populate("categoryId")
      .populate("author");

    res.status(200).json({ status: 200, message: "Blog updated successfully", response: updatedBlog });
  } catch (error) {
    console.error("Error updating blog:", error);
    res.status(500).json({ status: 500, message: "Internal server error" });
  }
};

const getOneBlog = async (req, res) => {
  try {
    const blog = await BlogModel.findById(req.params.id)
      .populate("categoryId")
      .populate("author");
    if (!blog) return res.status(404).json({ status: 404, message: "Blog not found" });
    res.status(200).json({ status: 200, response: blog });
  } catch (error) {
    res.status(500).json({ status: 500, message: error.message });
  }
};

const getBlogByUrl = async (req, res) => {
  const url = req.params.url;
  if (!/^[a-zA-Z0-9-_]+$/.test(url)) {
    return res.status(400).json({ status: 400, message: "Invalid URL format" });
  }
  try {
    const blog = await BlogModel.findOne({ url })
      .populate("categoryId")
      .populate("author")
      .lean();

    if (!blog) {
      return res.status(404).json({ status: 404, message: "Blog not found" });
    }

    return res.status(200).json({ status: 200, response: blog });
  } catch (error) {
    console.error("Error in getBlogByUrl:", error);
    return res.status(500).json({ status: 500, message: "Internal Server Error" });
  }
};

const getAllBlogs = async (req, res) => {
  try {
    const { page = 1, limit = 10, search, status, categorys, user } = req.query;
    const skip = (page - 1) * Number(limit);
    const query = {};

    if (search) {
      query.mainHeading = { $regex: new RegExp(search.trim(), "i") };
    }

    if (status !== undefined && status !== '') {
      query.status = status === 'true' ? true : status === 'false' ? false : status;
    }

    if (categorys === '' && user) {
      const inactiveCategories = await CategoryModel.find({ status: false }).select('_id');
      query.categoryId = { $nin: inactiveCategories.map(cat => cat._id) };
    } else if (categorys) {
      query.categoryId = categorys;
    }

    let blogsQuery = BlogModel.find(query)
      .populate("categoryId")
      .populate("author")
      .sort({ createdAt: -1 });

    const totalItems = await BlogModel.countDocuments(query);

    if (skip > 0) {
      blogsQuery = blogsQuery.skip(skip);
    }
    if (limit > 0) {
      blogsQuery = blogsQuery.limit(Number(limit));
    }

    const blogs = await blogsQuery;

    res.status(200).json({
      status: 200,
      response: blogs,
      totalItems,
      totalPages: Math.ceil(totalItems / Number(limit)),
      currentPage: Number(page)
    });

  } catch (error) {
    console.error("Error retrieving blogs:", error);
    res.status(500).json({ status: 500, message: error.message });
  }
};


const getRandomBlogs = async (req, res) => {
  try {
    const url = req.params.url;
    if (!/^[a-zA-Z0-9-_]+$/.test(url)) {
      return res.status(400).json({ status: 400, message: "Invalid URL format" });
    }
    const currentBlog = await BlogModel.findOne({ url });
    if (!currentBlog) {
      return res.status(404).json({ status: 404, message: "Blog not found" });
    }

    const id = currentBlog._id;
    const blogCount = await BlogModel.countDocuments({ _id: { $ne: id } });
    if (blogCount < 2) {
      return res.status(400).json({ status: 400, message: "Not enough blogs to select from" });
    }
    let randomIndices = [];
    while (randomIndices.length < 2) {
      const randomIndex = Math.floor(Math.random() * blogCount);
      if (!randomIndices.includes(randomIndex)) {
        randomIndices.push(randomIndex);
      }
    }
    const nextBlogs = await BlogModel.aggregate([
      { $match: { _id: { $ne: id }, status: true } },
      { $skip: randomIndices[0] },
      { $limit: 2 }
    ]);

    res.status(200).json({ status: 200, response: nextBlogs });
  } catch (error) {
    console.error("Error in getRandomBlogs:", error);
    res.status(500).json({ status: 500, message: error.message });
  }
};


// Delete Blog
const deleteBlog = async (req, res) => {
  try {
    const deletedBlog = await BlogModel.findByIdAndDelete(req.params.id);
    if (!deletedBlog) return res.status(404).json({ status: 404, message: "Blog not found" });
    res.status(200).json({ status: 200, message: "Blog deleted successfully" });
  } catch (error) {
    res.status(500).json({ status: 500, message: error.message });
  }
};

const addImages = async (req, res) => {
  try {
    let images = [];

    // Support multiple images
    if (req.files?.images?.length) {
      images = await Promise.all(
        req.files.images.map((file) => s3upload.uploadS3(file))
      );
    }

    // Optional single small image
    const imageSmallUrl = req.files?.imageSmall?.length
      ? await s3upload.uploadS3(req.files.imageSmall[0])
      : null;

    // No DB create
    res.status(200).json({
      status: 200,
      message: "Images uploaded successfully",
      response: {
        ...req.body,
        images,
        imageSmall: imageSmallUrl,
      },
    });
  } catch (error) {
    console.error("Error uploading blog images:", error);

    res.status(500).json({
      status: 500,
      message: error.message || "Internal server error",
    });
  }
};

module.exports = {
  createBlog,
  getOneBlog,
  getAllBlogs,
  updateBlog,
  deleteBlog,
  getRandomBlogs,
  getBlogByUrl,
  addImages
};
