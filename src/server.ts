import { config } from "./config.js";
import app from "./app.js";
import { connectDb } from "./db.js";

await connectDb()
app.listen(config.port,()=>{
    console.log("server running on port " + config.port );
})


export {app};