import { Router } from "express";
import { getAllData, getAllProblems, getCategories, getProblemsByCategory } from "../controllers/problemsController.js";
import { asyncHandler } from "../utils/helpers.js";
import { optinalAuthMiddleware } from "../middlewares/optionalAuthMiddleware.js";

const problemsRoute = Router();

problemsRoute.use(optinalAuthMiddleware)
problemsRoute.get("/",asyncHandler(getAllData))
problemsRoute.get("/problems",asyncHandler(getAllProblems))
problemsRoute.get("/problems/:category",asyncHandler(getProblemsByCategory))
problemsRoute.get('/categories',asyncHandler(getCategories))

export default problemsRoute