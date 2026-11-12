import { Router } from "express";
import { downloadVideoController, streamVideoController } from "../controller/video.controller.js";
import optionalAuthMiddleware from "../middleware/optional.middleware.js";
const videoRouter = Router();
videoRouter.post("/download", optionalAuthMiddleware, downloadVideoController);
videoRouter.get("/stream", streamVideoController);
export default videoRouter;