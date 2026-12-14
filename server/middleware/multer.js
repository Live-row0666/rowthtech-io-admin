const multer = require('multer');

const storage = multer.diskStorage({});

/** Original blog upload fields — unchanged */
const imagesUpload = multer({ storage }).fields([
  { name: 'image', maxCount: 1 },
  { name: 'imageSmall', maxCount: 1 },
  { name: 'coverImage', maxCount: 1 },
  { name: 'images', maxCount: 1 },
]);

/** Case-study upload fields — must match every file field the frontend can send */
const caseStudyUpload = multer({ storage }).fields([
  { name: 'coverImage', maxCount: 1 },   // cover / hero image
  { name: 'clientLogo', maxCount: 1 },   // client branding logo
  { name: 'ogImage', maxCount: 1 },   // SEO open-graph image
  // Tech-stack icons: techIcon_0 … techIcon_19
  ...Array.from({ length: 20 }, (_, i) => ({ name: `techIcon_${i}`, maxCount: 1 })),
]);

/** Author profile image + icon upload */
const authorUpload = multer({ storage }).fields([
  { name: "image", maxCount: 1 },
]);

module.exports = { imagesUpload, caseStudyUpload, authorUpload };
