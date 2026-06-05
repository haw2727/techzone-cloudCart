/**
 * Returns the base URL for direct server assets (e.g. uploaded images).
 * In dev, Vite proxies /uploads → localhost:5000, so we return empty string.
 * In production, the server serves everything from the same origin.
 */
export const getServerUrl = () => ''
