import express from "express";
import problemsRoute from "./routes/problemsRoute.js";
const app = express();

app.use(express.json())

app.use('/api',problemsRoute)

export default app