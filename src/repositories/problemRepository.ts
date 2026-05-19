import { Data } from "../models/data.js";

export const fetchAllData = async ()=>{
    return await Data.find({})
    // return await db.collection('data').find().toArray();
}

export const fetchProblemsByCategory = async (category:string)=>{
    return await Data.find({category:category}).select("problems -_id");
}

export const fetchCategories = ()=>{
    return Data.aggregate(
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
    );
}

export const fetchAllProblems = async ()=>{
    return await Data.aggregate(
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
    );
}