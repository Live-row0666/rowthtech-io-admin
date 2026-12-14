const ctrl = require("../controller/caseStudyCategory.controller");

module.exports = function (app) {
  app.get("/api/case-study-categories", ctrl.getAllCaseStudyCategories);
  app.post("/api/case-study-categories", ctrl.createCaseStudyCategory);
  app.get("/api/case-study-categories/:id", ctrl.getCaseStudyCategoryById);
  app.put("/api/case-study-categories/:id", ctrl.updateCaseStudy);      // ✅ Category suffix hata
  app.delete("/api/case-study-categories/:id", ctrl.deleteCaseStudy);   // ✅ Category suffix hata
};