import { Router } from "express";
import { login, register } from "../controllers/authController.js";
import { asyncHandler } from "../utils/helpers.js";

const authRoute = Router();

authRoute.post('/login',asyncHandler(login));
authRoute.post('/register',asyncHandler(register))


export default authRoute