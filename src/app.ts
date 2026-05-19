import express from "express";
import problemsRoute from "./routes/problemsRoute.js";
import authRoute from "./routes/authRoute.js";
import attemptRoute from "./routes/attemptRoute.js";
const app = express();

app.use(express.json())

app.use('/api/attempts',attemptRoute)
app.use('/api/data',problemsRoute)
app.use('/auth',authRoute)
export default app