import { Router } from "express";
import { asyncHandler } from "../utils/helpers.js";
import { getAttempts } from "../controllers/attemptController.js";
import { authenticationMiddleware } from "../middlewares/authenticationMiddleware.js";

const attemptRoute = Router();


// attemptRoute.get("/stats",asyncHandler(getAllData))
attemptRoute.get("/", authenticationMiddleware , asyncHandler(getAttempts))


export default attemptRoute