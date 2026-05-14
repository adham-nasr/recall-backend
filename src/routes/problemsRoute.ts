import { Router } from "express";
import { getAllData, getAllProblems, getCategories, getProblemsByCategory } from "../controllers/problemsController.js";
import type { Request, Response, NextFunction } from 'express';

const problemsRoute = Router();
export const asyncHandler =
  (
    fn: (req: Request, res: Response, next: NextFunction) => Promise<any>
  ) =>
  (req: Request, res: Response, next: NextFunction) =>
    Promise.resolve(fn(req, res, next)).catch(next);

problemsRoute.get("/data",asyncHandler(getAllData))
problemsRoute.get("/problems",asyncHandler(getAllProblems))
problemsRoute.get("/problems/:category",asyncHandler(getProblemsByCategory))


problemsRoute.get('/categories',asyncHandler(getCategories))

export default problemsRoute