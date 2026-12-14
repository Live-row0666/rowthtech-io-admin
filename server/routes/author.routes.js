const authorController = require("../controller/author.controller");
const { authorUpload } = require("../middleware/multer");

module.exports = function Route(app) {
  app.get("/api/authors", authorController.getAllAuthors);
  app.get("/api/authors/:id", authorController.getAuthorById);
  app.post("/api/authors", authorUpload, authorController.createAuthor);
  app.put("/api/authors/:id", authorUpload, authorController.updateAuthor);
  app.delete("/api/authors/:id", authorController.deleteAuthor);
};
