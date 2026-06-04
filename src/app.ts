import express from "express";
import problemsRoute from "./routes/problemsRoute.js";
import authRoute from "./routes/authRoute.js";
import attemptRoute from "./routes/attemptRoute.js";
import type { Request , Response , NextFunction  } from "express";

const app = express();

app.use(express.json())

app.use('/api/attempts',attemptRoute)
app.use('/api/data',problemsRoute)
app.use('/auth',authRoute)

// accumalted errors

app.use((error:Error,req:Request,res:Response,next:NextFunction)=>{
    console.log(error)
    res.status(500).json({message:"Internal Server Error"})
})
export default app