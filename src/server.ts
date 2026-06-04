import { config } from "./config.js";
import app from "./app.js";
import { connectDb } from "./db.js";

console.log("connecting to DB ....")
await connectDb()
app.listen(config.port,()=>{
    console.log("server running on port " + config.port );
})


export {app};