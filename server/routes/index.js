module.exports = function (app) {
    app.use(function (req, res, next) {
        res.header(
            "Access-Control-Allow-Headers",
            "x-access-token, Origin, Content-Type, Accept"
        );
        next();
    });

    require("./blog.routes")(app)
    require("./seo-blog.routes")(app)
    require("./login.routes")(app)
    require("./category.routes")(app)
    require("./costEstimationHeading.routes")(app)
    require("./costEstimationLable.routes")(app)
    require("./features.routes")(app)
    require("./costEstimationOffers.routes")(app)
    require("./country.routes")(app)
    require("./faqType.routes")(app)
    require("./faqCategory.routes")(app)
    require("./faq.routes")(app)
    require("./caseStudyCategory.routes")(app)
    require("./caseStudies.routes")(app)
    require("./author.routes")(app)
    require("./cyberrisk.routes")(app)
}