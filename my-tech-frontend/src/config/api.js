const configuredApiUrl = import.meta.env.VITE_API_URL?.trim()

console.log('Configured API URL:', configuredApiUrl)

export const API_BASE_URL = (configuredApiUrl || 'http://localhost:5000').replace(/\/+$/, '')
