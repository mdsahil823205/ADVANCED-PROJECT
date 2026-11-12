import axios from "axios"
const api = axios.create({
    baseURL: "http://localhost:3000/api/auth",
    withCredentials: true,
    headers: {
        "Content-Type": "application/json",
    }
})
export const registerUser = async ({ username, email, password }) => {
    try {
        const response = await api.post("/register", { username, email, password })
        return response.data
    } catch (error) {
        throw error
    }
}
export const verifyUser = async ({ username, email, password, otp }) => {
    try {
        const response = await api.post("/verify-otp", { username, email, password, otp })
        return response.data
    } catch (error) {
        throw error
    }
}
export const loginUser = async ({ emailOrUsername, password }) => {
    try {
        const response = await api.post("/login", { emailOrUsername, password })
        return response.data
    } catch (error) {
        throw error
    }
}
export const logoutUser = async () => {
    try {
        const response = await api.post("/logout")
        return response.data
    } catch (error) {
        throw error
    }
}
export const getCurrentUser = async () => {
    try {
        const response = await api.get("/get-me")
        return response.data
    } catch (error) {
        throw error
    }
}