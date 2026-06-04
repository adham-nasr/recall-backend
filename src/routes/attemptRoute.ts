import { Router } from "express";
import { asyncHandler } from "../utils/helpers.js";
// import { getAttempts } from "../controllers/attemptController.js";
import { authenticationMiddleware } from "../middlewares/authenticationMiddleware.js";
import { getAttempts, postAttempt } from "../controllers/attemptController.js";

const attemptRoute = Router();

attemptRoute.use(authenticationMiddleware)
// attemptRoute.get("/stats",asyncHandler(getAllData))
attemptRoute.get("/" , asyncHandler(getAttempts))
attemptRoute.post("/" , asyncHandler(postAttempt))
// attemptRoute.put("/:id" , asyncHandler(putAttempt))
// attemptRoute.patch("/:id" , asyncHandler(patchAttempt))
// attemptRoute.delete("/:id" , asyncHandler(patchAttempt))

export default attemptRoute