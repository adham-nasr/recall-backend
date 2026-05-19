import { Router } from "express";
import { getAllData, getAllProblems, getCategories, getProblemsByCategory } from "../controllers/problemsController.js";
import { asyncHandler } from "../utils/helpers.js";

const problemsRoute = Router();


problemsRoute.get("/",asyncHandler(getAllData))
problemsRoute.get("/problems",asyncHandler(getAllProblems))
problemsRoute.get("/problems/:category",asyncHandler(getProblemsByCategory))
problemsRoute.get('/categories',asyncHandler(getCategories))

export default problemsRoute