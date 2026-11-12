import express from "express";
import { historyController, deleteSingleHistoryController, deleteAllHistoryController, singleHistoryController } from "../controller/history.controller.js";
import isAuthMiddleware from "../middleware/isAuth.middleware.js";
const historyRouter = express.Router();

historyRouter.get("/", isAuthMiddleware, historyController);
historyRouter.get("/:id", isAuthMiddleware, singleHistoryController);
historyRouter.delete("/delete/:id", isAuthMiddleware, deleteSingleHistoryController);
historyRouter.delete("/delete-all", isAuthMiddleware, deleteAllHistoryController);
export default historyRouter;