import api from "./api";

export const registerUser = async (name, email, password) => {
    const response = await api.post('/api/auth/register', { name, email, password });
    return response.data;
}