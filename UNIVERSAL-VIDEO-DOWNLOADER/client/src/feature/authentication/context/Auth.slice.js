import { createSlice } from "@reduxjs/toolkit";
const initialState = {
    user: null,
    token: null,
    isAuthenticated: false,
    loading: true,
    error: null,
};
const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        setUser: (state, action) => {
            state.user = action.payload
        },
        setToken: (state, action) => {
            state.token = action.payload
        },
        setIsAuthenticated: (state, action) => {
            state.isAuthenticated = action.payload
        },
        setLoading: (state, action) => {
            state.loading = action.payload
        },
        setError: (state, action) => {
            state.error = action.payload
        }
    }
})
export const { setUser, setToken, setIsAuthenticated, setLoading, setError } = authSlice.actions
export default authSlice.reducer