// routes/caseStudies.route.js (FIXED)
const ctrl = require("../controller/caseStudies.controller");
const multer = require("multer");

/**
 * ✅ FIXED: Disk storage instead of memory storage
 * This ensures file.path exists for uploadS3()
 */
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, '/tmp'); // Temporary directory - S3 upload will handle actual storage
  },
  filename: (req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, unique + '-' + file.originalname);
  }
});

/**
 * ✅ Dynamic field generator for csImage_0 through csImage_n
 * Maximum 30 case study items per case (challenges: 3 + solution: 3 + results: 3 = max 9)
 * But we allow up to 30 to be safe for future expansion
 */
const getCaseStudyFields = () => {
  const fields = [
    { name: "coverImage", maxCount: 1 },
    { name: "clientLogo", maxCount: 1 }
  ];
  ["challenges", "solution", "results"].forEach(section => {
    for (let i = 0; i < 3; i++) {
      fields.push({
        name: `csImage_${section}_${i}`,
        maxCount: 1
      })
    }
  })


  return fields;
};


const upload = multer({
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB per file
  fileFilter: (req, file, cb) => {
    // ✅ Only allow image files
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error(`Only image files allowed. Received: ${file.mimetype}`));
    }
  }
}).fields(getCaseStudyFields());

module.exports = function Route(app) {
  // ✅ Public endpoints (no upload needed)
  app.get("/api/case-studies/featured", ctrl.getFeaturedCaseStudies);
  app.get("/api/case-studies/published", ctrl.getPublishedCaseStudies);
  app.get("/api/case-studies/slug/:slug", ctrl.getCaseStudyBySlug);
  app.get("/api/case-studies/category/:categoryId", ctrl.getCaseStudiesByCategory);
  app.post("/api/case-studies/reorder-normalize", ctrl.normalizeOrders);

  // ✅ Admin endpoints (with upload middleware)
  app.get("/api/case-studies", ctrl.getAllCaseStudies);
  app.post("/api/case-studies", upload, ctrl.createCaseStudy);           // CREATE
  app.get("/api/case-studies/:id", ctrl.getCaseStudyById);
  app.put("/api/case-studies/:id", upload, ctrl.updateCaseStudy);        // UPDATE
  app.delete("/api/case-studies/:id", ctrl.deleteCaseStudy);
};