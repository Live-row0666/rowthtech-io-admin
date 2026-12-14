const path = require('path');
const dotenv = require('dotenv');

const serverRoot = path.resolve(__dirname, '..');
// Preserve values injected by Docker or the shell, then load local overrides.
dotenv.config({ path: path.join(serverRoot, '.env') });
const environment = process.env.NODE_ENV || 'staging';
if (!/^[a-zA-Z0-9_-]+$/.test(environment)) {
    throw new Error('NODE_ENV must be a valid environment name');
}
dotenv.config({ path: path.join(serverRoot, `.env.${environment}`) });
