import axios, { type AxiosInstance } from 'axios';


const api: AxiosInstance = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
});

api.interceptors.request.use((config) => {
    return config
}, (error) => {
    return Promise.reject(error)
})

export default api