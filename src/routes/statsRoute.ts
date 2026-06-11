import { Router } from "express";
import { asyncHandler } from "../utils/helpers.js";
// import { getAttempts } from "../controllers/attemptController.js";
import { authenticationMiddleware } from "../middlewares/authenticationMiddleware.js";
import { getStats } from "../controllers/statsController.js";

const statsRoute = Router();

statsRoute.use(authenticationMiddleware)
statsRoute.get("/" , asyncHandler(getStats))
// attemptRoute.put("/:id" , asyncHandler(putAttempt))
// attemptRoute.patch("/:id" , asyncHandler(patchAttempt))
// attemptRoute.delete("/:id" , asyncHandler(patchAttempt))

export default statsRoute