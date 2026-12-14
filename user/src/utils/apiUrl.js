const DEFAULT_API_BASE_URL = "https://www.rowthtech.com/api/";

export const buildApiUrl = (path) => {
  const baseUrl = process.env.REACT_APP_API_URL || DEFAULT_API_BASE_URL;
  const normalizedBaseUrl = baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`;
  const normalizedPath = path.startsWith("/") ? path.slice(1) : path;

  return `${normalizedBaseUrl}${normalizedPath}`;
};
