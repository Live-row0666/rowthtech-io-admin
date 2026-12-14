require("dotenv").config();
const mongoose = require("mongoose");
const { Schema } = mongoose;

/* ==========================
   CATEGORY SCHEMA
========================== */
const categorySchema = new Schema(
  {
    name: { type: String, required: true, trim: true, unique: true, maxlength: 60 },
    slug: { type: String, unique: true, lowercase: true, trim: true },
    isActive: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
    isDeleted: { type: Boolean, default: false },
  },
  { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } }
);

categorySchema.pre("save", function (next) {
  if (!this.slug || this.isModified("name")) {
    this.slug = this.name.toLowerCase().trim()
      .replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-");
  }
  next();
});

/* ==========================
   REUSABLE SUB-SCHEMAS
========================== */

/** Stat row: numeric value + label - MAX 3 */
const statItemSchema = new Schema(
  {
    label: { type: String, required: true, maxlength: 100 },
    value: {
      type: String,
      required: true,
      maxlength: 20,
      validate: {
        validator: function (v) {
          // Allow numbers, letters, $, #, %, +, _, /, -, ., comma, space
          return !v || /^[a-zA-Z0-9$#%+_/\-.,\s]+$/.test(v);
        },
        message: 'Value can only contain numbers, letters, $, #, %, +, _, /, -, ., comma'
      }
    },
    order: { type: Number, default: 0 }
  },
  { _id: false }
);

/** Title + Description item (for Challenges, Results, etc.) - MIN 1, MAX 3 */
const titleDescriptionSchema = new Schema(
  {
    title: { type: String, required: true, maxlength: 200 },
    description: { type: String, maxlength: 1000 },
    image: { type: String },  // ✅ Image URL for each item
    order: { type: Number, default: 0 }
  },
  { _id: false }
);

/** Feature bullet (for Features section - MAX 3) */
const featureBulletSchema = new Schema(
  {
    title: { type: String, required: true, maxlength: 100 },
    description: { type: String, maxlength: 500 },
    order: { type: Number, default: 0 }
  },
  { _id: false }
);

/* ==========================
   CASE STUDY EMBEDDED SCHEMA
========================== */
const caseStudySchema = new Schema(
  {
    overview: { type: String, maxlength: 2000 },
    challenges: {
      items: {
        type: [titleDescriptionSchema],
        validate: {
          validator: function (v) {
            return !v || v.length === 0 || (v.length >= 1 && v.length <= 3);
          },
          message: 'Challenges must have between 1 and 3 items'
        }
      }
    },
    solution: {
      items: {
        type: [titleDescriptionSchema],
        validate: {
          validator: function (v) {
            return !v || v.length === 0 || (v.length >= 1 && v.length <= 3);
          },
          message: 'Solution must have between 1 and 3 items'
        }
      }
    },
    results: {
      items: {
        type: [titleDescriptionSchema],
        validate: {
          validator: function (v) {
            return !v || v.length === 0 || (v.length >= 1 && v.length <= 3);
          },
          message: 'Results must have between 1 and 3 items'
        }
      }
    },
    conclusion: { type: String, maxlength: 2000 },
  },
  { _id: false }
);

/* ==========================
   PROJECT SCHEMA (main model)
========================== */
const projectSchema = new Schema(
  {
    /* ── Core ── */
    title: { type: String, required: true, trim: true, maxlength: 200 },
    slug: { type: String, unique: true, lowercase: true, trim: true },
    tagline: { type: String, maxlength: 200 },
    description: { type: String, maxlength: 2000 },
    tags: {
      tag1: {
        type: String,
        trim: true,
        default: ""
      },
      tag2: {
        type: String,
        trim: true,
        default: ""
      },
      tag3: {
        type: String,
        trim: true,
        default: ""
      }
    },
    category: { type: Schema.Types.ObjectId, ref: "ProjectCategory", required: true },

    /* ── Media ── */
    coverImage: { url: String, altText: String },

    /* ── Quick Stats strip - MAX 3 ── */
    stats: {
      type: [statItemSchema],
      validate: {
        validator: function (v) {
          return !v || v.length <= 3;
        },
        message: 'Maximum 3 statistics allowed'
      }
    },


    /* ── Features (3 column) - MAX 3 ── */
    featureBullets: {
      type: [featureBulletSchema],
      validate: {
        validator: function (v) {
          return !v || v.length <= 3;
        },
        message: 'Maximum 3 features allowed'
      }
    },

    /* ── Full detailed Case Study ── */
    caseStudy: { type: caseStudySchema },

    /* ── Meta ── */
    externalLink: { type: String, maxlength: 200 },
    status: { type: String, enum: ["draft", "review", "published", "archived"], default: "draft" },
    isFeatured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
    viewCount: { type: Number, default: 0 },
    isDeleted: { type: Boolean, default: false },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

projectSchema.pre("save", function (next) {
  if (!this.slug || this.isModified("title")) {
    this.slug = this.title.toLowerCase().trim()
      .replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-");
  }
  next();
});

/* ==========================
   REGISTER MODELS
========================== */
const ProjectCategory = mongoose.models.ProjectCategory
  || mongoose.model("ProjectCategory", categorySchema, "projectcategories");

const Project = mongoose.models.Project
  || mongoose.model("Project", projectSchema);

module.exports = { Project, ProjectCategory };