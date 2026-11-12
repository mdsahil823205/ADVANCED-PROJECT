import { configureStore } from "@reduxjs/toolkit"
import authReducer from "../feature/authentication/context/Auth.slice.js"
const store = configureStore({
    reducer: {
        auth: authReducer
    }
})
export default store