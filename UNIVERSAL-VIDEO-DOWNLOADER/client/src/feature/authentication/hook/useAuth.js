import { registerUser, verifyUser, loginUser, logoutUser, getCurrentUser } from "../service/auth.api";
import { setUser, setToken, setIsAuthenticated, setLoading, setError } from "../context/Auth.slice.js"
import { useDispatch } from "react-redux";
export const useAuth = () => {
    const dispatch = useDispatch()
    const setLoading = (value) => dispatch(setLoading(value))
    const setUser = (value) => dispatch(setUser(value))
    const setToken = (value) => dispatch(setToken(value))
    const setIsAuthenticated = (value) => dispatch(setIsAuthenticated(value))
    const setError = (value) => dispatch(setError(value))
    const handleRegister = async ({ username, email, password }) => {
        try {
            setLoading(true)
            const data = await registerUser({ username, email, password })
            if (data.success) {
                setUser(data.user)
                return data?.user
            }
            else {
                setError(data.message)
                setLoading(false)
                return data?.user
            }
        } catch (err) {
            setError(err.message)
            setLoading(false)
            return err
        }
    }

    const hadleVerifyUser = async ({ username, email, password, otp }) => {
        try {
            setLoading(true)
            const data = await verifyUser({ username, email, password, otp })
            if (data.success) {
                setUser(data.user)
                setToken(data.token)
                setIsAuthenticated(true)
                return data
            }
            else {
                setError(data.message)
                setLoading(false)
                return data
            }
        } catch (err) {
            setError(err.message)
            setLoading(false)
            return err
        }
    }
    const handleLogin = async ({ email, password }) => {
        try {
            setLoading(true)
            const data = await loginUser({ email, password })
            if (data.success) {
                setUser(data.user)
                setToken(data.token)
                setIsAuthenticated(true)
                return data
            }
            else {
                setError(data.message)
                setLoading(false)
                return data
            }

        } catch (err) {
            setError(err.message)
            setLoading(false)
            return err
        }
    }
    const hadleGetMe = async () => {
        try {
            setLoading(true)
            const data = await getCurrentUser()
            if (data.success) {
                setUser(data.user)
                setToken(data.token)
                setIsAuthenticated(true)
                return data
            }
            else {
                setError(data.message)
                setLoading(false)
                return data
            }
        } catch (err) {
            setError(err.message)
            setLoading(false)
            return err
        }
    }
}
