import mongoose from "mongoose";
import { Attempt, type AttemptType } from "../models/attempt.js";
import { getProblemsByCategory } from "../controllers/problemsController.js";


export const fetchStats = async(userId:string)=> {
    
    return await Attempt.aggregate([

        // All Attempts
        {
            $match:{
                userId: new mongoose.Types.ObjectId(userId),
                state:true
            }
        },

        // Only correct Attempts For the UserId

        {
            $lookup:{
                from:"problem",
                localField:"problemId",
                foreignField:"_id",
                as:"problem"
            }
        },
        {
            $unwind:"$problem"
        },
         //  Attempts and  Problem Collections JOINED

        {
            $addFields:{
                "category_id":"$problem.category_id"
            }
        },
        {
            $project:{
                "problem":0
            }
        },
        {
            $group:{
                _id: "$category_id",
                solved:{
                    $sum:1
                }
            }
        },
        /// after that stage , data >>  [ { _id:"<category1_id>" , solved:number }   , { _id:"<category2_id>" , solved:number } ]
        {
            $addFields:{
                category_id:"$_id"
            }
        },
        {
            $project:{
                _id:0
            }
        },
        /// after that stage , data >>  [ { category_id:"<category1_id>" , solved:number }   , { category_id:"<category2_id>" , solved:number } ]

        {
            $lookup:{
                from:"category",
                localField:"category_id",
                foreignField:"_id",
                as:"category"
            }
        },
        {
            $addFields:{
                category: { 
                    $arrayElemAt: ["$category.name", 0] 
                },
            }
        }
    ])
}




export const fetchAttemptedStats = async(userId:string)=> {

    return await Attempt.aggregate([

        // All Attempts
        {
            $match:{
                userId: new mongoose.Types.ObjectId(userId),
                state:true
            }
        },

        // Only correct Attempts For the UserId

        {
            $lookup:{
                from:"problem",
                localField:"problemId",
                foreignField:"_id",
                as:"problem"
            }
        },
        {
            $unwind:"$problem"
        },
         //  Attempts and  Problem Collections JOINED

        {
            $addFields:{
                "category_id":"$problem.category_id"
            }
        },
        {
            $project:{
                "problem":0
            }
        },
        {
            $group:{
                _id: "$category_id",
                solved:{
                    $sum:1
                }
            }
        },
        /// after that stage , data >>  [ { _id:"<category1_id>" , solved:number }   , { _id:"<category2_id>" , solved:number } ]
        {
            $addFields:{
                category_id:"$_id"
            }
        },
        {
            $project:{
                _id:0
            }
        },
        /// after that stage , data >>  [ { category_id:"<category1_id>" , solved:number }   , { category_id:"<category2_id>" , solved:number } ]

        {
            $lookup:{
                from:"category",
                localField:"category_id",
                foreignField:"_id",
                as:"category"
            }
        },
        {
            $addFields:{
                category: { 
                    $arrayElemAt: ["$category.name", 0] 
                },
            }
        },
        {
            $lookup:{
                from:"problem",
                localField:"category_id",
                foreignField:"category_id",
                as:"problems"
            }
        },
        {
            $addFields:{
                total: { 
                    $size:"$problems"
                },
            }
        },
        {
            $project:{
                problems:0
            }
        }
    ])
}
