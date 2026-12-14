
import Config from "../../config";
const API = Config.REACT_APP_API_URL;

export const GetAPI = `${API}getAllBlogs?`;
export const PostAPI = `${API}createBlog`;
export const PutAPI = `${API}updateBlog`;
export const DeleteAPI = `${API}deleteBlog`;
export const GETONEAPI = `${API}getBlog`;

export const GetCATEGORY = `${API}`;  // used as: ${GetCATEGORY}getCategory
export const PostCATEGORY = `${API}category`;
export const PutCATEGORY = `${API}category`;
export const DeleteCATEGORY = `${API}category`;
export const ToggleStatusCATEGORY = `${API}category`;

export const GetCostEstimationHeadings = `${API}cost-estimation-headings`;
export const GetCostEstimationLabels = `${API}cost-estimation-labels`;
export const AddFeature = `${API}create-feature`;
export const GetFeatures = `${API}create-feature/findAll`;
export const UpdateFeature = `${API}create-feature`;
export const DeleteFeature = `${API}create-feature`;
export const DragNDropApi = `${API}cost-estimation-headings/reorder`;
export const GetAppSizesApi = `${API}cost-estimation/app-sizes`;
export const CreateOffersApi = `${API}cost-estimation/offers/create`;
export const getOffersApi = `${API}cost-estimation/offers`;
export const updateOffers = `${API}cost-estimation/offers/update`;
export const deleteOffers = `${API}cost-estimation/offers/delete`;

export const GetFaqs = `${API}faq`;
export const PostFaq = `${API}faq`;
export const PutFaq = `${API}faq`;
export const DeleteFaq = `${API}faq`;
export const ToggleStatusFaq = `${API}faq`;

export const GetFaqCategories = `${API}faq-category`;
export const PostFaqCategory = `${API}faq-category`;
export const PutFaqCategory = `${API}faq-category`;
export const DeleteFaqCategory = `${API}faq-category`;

// Case Studies — always uses the local dev server, isolated from the live API
// const CASE_STUDIES_API = process.env.REACT_APP_CASE_STUDIES_API_URL || 'http://localhost:8081/api/';
export const GetCaseStudies = `${API}case-studies`;
export const PostCaseStudy = `${API}case-studies`;
export const PutCaseStudy = `${API}case-studies`;
export const DeleteCaseStudy = `${API}case-studies`;
export const GetCaseStudyBySlug = `${API}case-studies/slug`;
export const GetFeaturedCaseStudies = `${API}case-studies/featured`;
export const GetPublishedCaseStudies = `${API}case-studies/published`;
export const NormalizeCaseStudyOrders = `${API}case-studies/reorder-normalize`;

// Case Study Categories (project categories — separate from blog categories)
export const GetCaseStudyCategories = `${API}case-study-categories`;
export const PostCaseStudyCategory = `${API}case-study-categories`;
export const PutCaseStudyCategory = `${API}case-study-categories`;
export const DeleteCaseStudyCategory = `${API}case-study-categories`;

export const GetAuthors = `${API}authors`;
export const PostAuthor = `${API}authors`;
export const PutAuthor = `${API}authors`;
export const DeleteAuthor = `${API}authors`;
