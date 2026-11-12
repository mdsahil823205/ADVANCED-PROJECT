import { verifyToken } from "../utils/generateToken.js";
import userModel from "../model/user.model.js";

const optionalAuthMiddleware = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        const token = req.cookies?.token || (authHeader?.startsWith("Bearer") ? authHeader.split(" ")[1] : authHeader);
        // if token is not found then return next
        if (!token) {
            return next();
        }
        // verify token
        const decodedToken = verifyToken(token);

        if (!decodedToken) {
            return next();
        }
        // find user
        const user = await userModel.findById(decodedToken.id || decodedToken._id).select("-password");

        if (user) {
            req.user = user;
        }

        next();
    } catch (error) {
        console.error("Optional Auth Error:", error.message);
        next();
    }
};

export default optionalAuthMiddleware;