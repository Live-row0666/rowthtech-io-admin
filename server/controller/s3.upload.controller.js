/**
 * S3 Upload Controller (WITH LOCAL FALLBACK)
 * Supports both multer.diskStorage() and multer.memoryStorage()
 * Falls back to local /uploads/ folder if S3 credentials are not set or if upload fails.
 */

const { S3 } = require('aws-sdk');
const fs     = require('fs');
const path   = require('path');
const crypto = require('crypto');

function saveLocalFile(file, unique, baseName, ext) {
    const filename = `${unique}-${baseName}${ext}`;
    const uploadsDir = path.join(__dirname, '..', 'uploads');
    if (!fs.existsSync(uploadsDir)) {
        fs.mkdirSync(uploadsDir, { recursive: true });
    }
    const destPath = path.join(uploadsDir, filename);

    if (file.buffer) {
        fs.writeFileSync(destPath, file.buffer);
    } else if (file.path) {
        fs.copyFileSync(file.path, destPath);
    }

    const baseUrl = process.env.BASE_URL || 'http://localhost:8081';
    const fileUrl = `${baseUrl.replace(/\/$/, '')}/uploads/${filename}`;
    return Promise.resolve(fileUrl);
}

module.exports.uploadS3 = async (file) => {
    if (!file) throw new Error('No file provided');

    // Build a unique key: timestamp + 6-char hex + original filename
    const ext      = path.extname(file.originalname);
    const baseName = path.basename(file.originalname, ext)
                        .replace(/[^a-zA-Z0-9_-]/g, '_')  // sanitise
                        .substring(0, 60);                 // cap length
    const unique   = `${Date.now()}-${crypto.randomBytes(3).toString('hex')}`;
    const fileKey  = `rowthtechBlog/${unique}-${baseName}${ext}`;

    // ✅ Fallback to local storage if S3 env variables are missing
    if (!process.env.ACCESS_KEY || !process.env.ACCESS_SECRET || !process.env.BUCKET) {
        console.warn('⚠️ S3 credentials missing in process.env. Saving file locally to /uploads');
        return saveLocalFile(file, unique, baseName, ext);
    }

    const s3 = new S3({
        accessKeyId:     process.env.ACCESS_KEY,
        secretAccessKey: process.env.ACCESS_SECRET,
        region:          process.env.REGION,
    });

    // ✅ Support both disk storage (file.path) and memory storage (file.buffer)
    let buffer;
    if (file.buffer) {
        buffer = file.buffer;
    } else if (file.path) {
        buffer = fs.readFileSync(file.path);
    } else {
        throw new Error('File has no buffer or path');
    }

    const params = {
        Bucket:      process.env.BUCKET,
        ContentType: file.mimetype,
        Key:         fileKey,
        Body:        buffer,
    };

    return new Promise((resolve, reject) => {
        s3.upload(params, (err, data) => {
            if (err) {
                console.error('[S3 upload error]', err);
                console.warn('⚠️ S3 upload failed, falling back to local file upload');
                saveLocalFile(file, unique, baseName, ext)
                    .then(resolve)
                    .catch(reject);
            } else {
                resolve(data.Location);
            }
        });
    });
};