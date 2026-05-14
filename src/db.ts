import { Db,  MongoClient } from "mongodb";
const url = "mongodb://localhost:27017";
const client = new MongoClient(url);


let conn = await client.connect();
let db = conn.db("recall");



export default db;



// import { Db,  MongoClient } from "mongodb";

// class Database{

//     db:any = null;

//     constructor(url:string){

//         if(db)
//             return db;

//         const client = new MongoClient(url);
//         client.connect().then((conn)=>{
//             const con = conn;
//             this.db = conn.db("recall")
//             return this.db
//         });
//     }
// }

// let db = new Database("mongodb://localhost:27017")

// export default db;