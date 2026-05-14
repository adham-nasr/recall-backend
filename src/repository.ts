import db from "./db.js";


export const fetchAllData = async ()=>{
    return await db.collection('data').find().toArray();
}

export const fetchProblemsByCategory = async (category:string)=>{
    return await db.collection("data").find({category:category},{projection:{_id:0,problems:1}}).toArray();
}

export const fetchCategories = ()=>{
    return db.collection('data').aggregate(
        [
            {
                $project:{
                    category:1,
                    _id:0,
                    id:1,
                    size:{$size:"$problems"}
                }
            }
        ]
    ).toArray();
}

export const fetchAllProblems = async ()=>{
    return await db.collection('data').aggregate(
        [
            {
                $project:{problems:1}
            },
            {
                $unwind:"$problems"
            },
            {
                $group:{
                    _id: null,
                    items: {$push:"$problems"}
                }
            },
            {
                $project:{_id:0,problems:"$items"}
            }
        ]
    ).toArray();
}