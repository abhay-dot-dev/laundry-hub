import axios from 'axios';

// axios configuration
const api = axios.create({
    baseURL: 'http://localhost:3000'
})

export default api;