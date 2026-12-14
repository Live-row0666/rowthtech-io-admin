const FAQ = require("../models/faq.model");

// const createFaq = async (req, res) => {
//   try {
//     const {
//       heading,
//       subheading,
//       question,
//       answer,
//       pageUrl,
//       category,
//       isActive,
//       order,
//     } = req.body;
//     if (pageUrl && category) {
//       const limitError = await checkLimits(pageUrl, category);
//       if (limitError) return res.status(400).json({ message: limitError });
//     }
//     const faq = await new FAQ({
//       heading,
//       subheading,
//       question,
//       answer,
//       pageUrl,
//       category,
//       isActive,
//       order,
//     }).save();
//     res.status(201).json({ message: "FAQ created successfully", faq });
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// };
const createFaq = async (req, res) => {
  try {
    const {
      heading,
      subheading,
      faqs,
      pageUrl,
      category,
      isActive,
      order,
    } = req.body;

    // validation
    if (!faqs || !Array.isArray(faqs) || faqs.length === 0) {
      return res.status(400).json({
        message: "At least one FAQ is required",
      });
    }

    // category/page limit check removed — unlimited FAQs allowed

    // prepare data for mongo
    const faqData = faqs.map((item) => ({
      heading,
      subheading,
      question: item.question,
      answer: item.answer,
      pageUrl,
      category,
      isActive,
      order,
    }));

    // insert multiple documents
    const savedFaqs = await FAQ.insertMany(faqData);

    return res.status(201).json({
      message: "FAQs created successfully",
      response: savedFaqs,
    });

  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
};

const getAllFaqs = async (req, res) => {
  try {
    const { page, limit, isActive, category, pageUrl } = req.query;

    const query = {};
    if (isActive !== undefined) query.isActive = isActive === "true";
    if (category) query.category = category;
    if (pageUrl) query.pageUrl = pageUrl.toLowerCase().trim();

    // Only paginate if a limit was explicitly provided.
    // If no limit/page is sent, return everything that matches the filters.
    const shouldPaginate = limit !== undefined;
    const numericLimit = shouldPaginate ? Number(limit) : null;
    const numericPage = shouldPaginate ? Number(page) || 1 : 1;
    const skip = shouldPaginate ? (numericPage - 1) * numericLimit : 0;

    let faqsQuery = FAQ.find(query).sort({ order: 1, createdAt: 1 });
    if (shouldPaginate) {
      faqsQuery = faqsQuery.skip(skip).limit(numericLimit);
    }

    const [faqs, totalItems, categories] = await Promise.all([
      faqsQuery,
      FAQ.countDocuments(query),
      pageUrl
        ? FAQ.distinct("category", { pageUrl: pageUrl.toLowerCase().trim() })
        : Promise.resolve([]),
    ]);

    res.status(200).json({
      status: 200,
      response: faqs,
      categories,
      totalItems,
      totalPages: shouldPaginate ? Math.ceil(totalItems / numericLimit) : 1,
      currentPage: numericPage,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getFaqById = async (req, res) => {
  try {
    const faq = await FAQ.findById(req.params.id);
    if (!faq) return res.status(404).json({ message: "FAQ not found" });
    res.status(200).json({ faq });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// const updateFaq = async (req, res) => {
//   try {
//     const {
//       heading,
//       subheading,
//       question,
//       answer,
//       pageUrl,
//       category,
//       isActive,
//       order,
//     } = req.body;
//     const existing = await FAQ.findById(req.params.id);
//     if (!existing) return res.status(404).json({ message: "FAQ not found" });
//     const urlChanged =
//       pageUrl && pageUrl.toLowerCase().trim() !== existing.pageUrl;
//     const categoryChanged = category && category !== existing.category;
//     if ((urlChanged || categoryChanged) && pageUrl && category) {
//       const limitError = await checkLimits(pageUrl, category, req.params.id);
//       if (limitError) return res.status(400).json({ message: limitError });
//     }
//     const updated = await FAQ.findByIdAndUpdate(
//       req.params.id,
//       {
//         heading,
//         subheading,
//         question,
//         answer,
//         pageUrl,
//         category,
//         isActive,
//         order,
//       },
//       { new: true },
//     );
//     res.status(200).json({ message: "FAQ updated successfully", faq: updated });
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// };
const updateFaq = async (req, res) => {
  try {
    const {
      heading,
      subheading,
      question,
      answer,
      faqs,
      pageUrl,
      category,
      isActive,
      order,
    } = req.body;

    const existing = await FAQ.findById(req.params.id);

    if (!existing) {
      return res.status(404).json({
        message: "FAQ not found",
      });
    }

    // determine effective pageUrl for comparison/limits
    const normalizedPageUrl = pageUrl ? pageUrl.toLowerCase().trim() : existing.pageUrl;

    const urlChanged = pageUrl && normalizedPageUrl !== existing.pageUrl;

    const categoryChanged = category && category !== existing.category;

    if ((urlChanged || categoryChanged) && pageUrl && category) {
      // limit check removed — unlimited FAQs allowed
    }

    // If caller supplied `faqs` array (create/edit via admin UI), use first item for question/answer
    let newQuestion = question;
    let newAnswer = answer;
    if (faqs && Array.isArray(faqs) && faqs.length > 0) {
      // prefer explicit values from the first FAQ entry
      newQuestion = faqs[0].question !== undefined ? faqs[0].question : newQuestion;
      newAnswer = faqs[0].answer !== undefined ? faqs[0].answer : newAnswer;
    }

    const updateObj = {
      heading,
      subheading,
      question: faqs[0]?.question || newQuestion,
      answer: faqs[0]?.answer || newAnswer,
      pageUrl: normalizedPageUrl,
      category,
      isActive,
      order,
    };

    const updated = await FAQ.findByIdAndUpdate(req.params.id, updateObj, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      message: "FAQ updated successfully",
      faq: updated,
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};
const updateFaqStatus = async (req, res) => {
  try {
    const updated = await FAQ.findByIdAndUpdate(
      req.params.id,
      { isActive: req.body.isActive },
      { new: true },
    );
    if (!updated) return res.status(404).json({ message: "FAQ not found" });
    res.status(200).json({ message: "FAQ status updated", faq: updated });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deleteFaq = async (req, res) => {
  try {
    const deleted = await FAQ.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "FAQ not found" });
    res.status(200).json({ message: "FAQ deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  createFaq,
  getAllFaqs,
  getFaqById,
  updateFaq,
  updateFaqStatus,
  deleteFaq,
};
