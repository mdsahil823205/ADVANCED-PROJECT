import { verifyToken } from "../utils/generateToken.js";
import userModel from "../model/user.model.js";

const isAuthMiddleware = async (req, res, next) => {
    try {
        // 1. first check if token is in cookies or headers
        const authHeader = req.headers.authorization;
        // if token is in cookies or headers  if header is present then split it and take the second element
        const token = req.cookies?.token || (authHeader?.startsWith("Bearer") ? authHeader.split(" ")[1] : authHeader);
        // if token is not found
        if (!token) {
            return res.status(401).json({ success: false, message: "Unauthorized: Please login first" });
        }
        // verify token
        const decodedToken = verifyToken(token);
        if (!decodedToken) {
            return res.status(401).json({ success: false, message: "Invalid or expired token" });
        }
        // find user
        const user = await userModel.findById(decodedToken.id || decodedToken._id).select("-password");
        // if user not found
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }
        // attach user to request
        req.user = user;
        next();
    } catch (error) {
        console.error("Auth Middleware Error:", error.message);
        return res.status(500).json({ success: false, message: "Internal server error" });
    }
};
export default isAuthMiddleware

