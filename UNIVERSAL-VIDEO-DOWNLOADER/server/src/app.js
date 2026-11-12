import express from "express";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import cors from "cors";
const app = express();
// middleware
app.use(cors({
    origin: true,
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));
app.use(cookieParser());

// routes
import authRouter from "./routes/auth.route.js";
import videoRouter from "./routes/video.route.js";
import historyRouter from "./routes/history.route.js";
import forgetPasswordRouter from "./routes/forgetPassword.route.js";
app.use("/api/auth", authRouter);
app.use("/api/forget", forgetPasswordRouter);
app.use("/api/video", videoRouter);
app.use("/api/history", historyRouter);

export default app;