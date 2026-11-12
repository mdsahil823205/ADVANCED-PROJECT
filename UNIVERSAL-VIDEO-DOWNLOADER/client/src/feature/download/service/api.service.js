import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:3000/api/video/download",
    withCredentials: true
})

export const downloadVideo = async (url) => {
    try {
        const response = await api.post("/", { url })
        return response.data;
    } catch (error) {
        console.log(error);
        return error;
    }
}

export default api;