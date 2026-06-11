import mongoose, { type PipelineStage } from "mongoose";
import { Category, Problem } from "../models/data.js";
import { practiceCriterias, type practiceCriteria } from "../utils/constants.js";
import type { Attempt } from "../models/attempt.js";

export const fetchAllData = async ()=>{
    return await Category.aggregate([
        {
            $lookup:{
                from:'problem',
                localField:'_id',
                foreignField:'category_id',
                as:"problems"
            }
        }
    ])
}

export const fetchProblemsByCategory = async (categoryName:string)=>{
    return await Problem.aggregate([
        {
            $lookup:{
                from:'category',
                localField:'category_id',
                foreignField:'_id',
                as:"category"
            }
        },
        {
            $match:{
                "category.name":categoryName
            }
        },
        {
            $project:{
                category:0
            }
        }
    ]).sort("pNumber")
}

export const fetchCategories = async ()=>{
    console.log("IN REPOSITORY")
   return await Category.aggregate([
        {
            $lookup:{
                from:'problem',
                localField:'_id',
                foreignField:'category_id',
                as:"problems"
            }
        },
        {
            $addFields:{
                "count":{$size:"$problems"}
            }
        },
        {
            $project:{
                problems:0
            }
        }
   ])
}

export const fetchAllProblems = async ()=>{
        return await Problem.aggregate([
        {
            $lookup:{
                from:'category',
                localField:'category_id',
                foreignField:'_id',
                as:"category"
            }
        },
        {
            $addFields:{
                category: { 
                    $arrayElemAt: ["$category.name", 0] 
                }
            }
        },
        {
            $project:{
                category_id:0,
            },
        },
    ])
}

export const fetchAllProblemsAndAttempts = async (criteria:practiceCriteria,user_id:string)=>{
    let filterStage:PipelineStage.Match = {$match:{}};
    if(criteria === practiceCriterias.UNATTEMPTED)
    {
        filterStage={
            $match:{
                attempt:{
                    $exists:false
                }
            }
        }
    }
    else if(criteria === practiceCriterias.UNSOLVED)
    {
        filterStage={
            $match:{
                $or:[
                    {
                        attempt:{
                            $exists:false
                        }
                    },
                    {
                        "attempt":false
                    }
                ]
            }
        }
    }
    else if(criteria === practiceCriterias.WRONG_ATTEMPT)
    {
        filterStage={
            $match:
            {
                "attempt":false
            }
        }
    }
        return await Problem.aggregate([
        {
            $lookup:{
                from:'category',
                localField:'category_id',
                foreignField:'_id',
                as:"category"
            }
        },
        {
            $addFields:{
                category: { 
                    $arrayElemAt: ["$category.name", 0] 
                }
            }
        },
        {
            $project:{
                category_id:0,
            },
        },
        {
            $lookup:{
                from:'attempt',
                localField:'_id',
                foreignField:'problemId',
                pipeline:[
                    {
                        $match:{
                            userId: new mongoose.Types.ObjectId( user_id)
                        }
                    }
                ],
                as:"attempt"
            }
        },
        {
            $addFields:{
                attempt: { 
                    $cond: {
                        if: { $eq: ["$attempt",[] ] },
                        then: "$$REMOVE", // Deletes the field completely
                        else: {$arrayElemAt: ["$attempt.state", 0] }
                    }
                }
            }
        },
        {
            ...filterStage
        }
        
    ])
}



export const fetchProblemsByCategoryAndAttempts = async (categoryName:string,criteria:practiceCriteria,user_id:string)=>{
    
    let filterStage:PipelineStage.Match = {$match:{}};
    if(criteria === practiceCriterias.UNATTEMPTED)
    {
        filterStage={
            $match:{
                attempt:{
                    $exists:false
                }
            }
        }
    }
    else if(criteria === practiceCriterias.UNSOLVED)
    {
        filterStage={
            $match:{
                $or:[
                    {
                        attempt:{
                            $exists:false
                        }
                    },
                    {
                        "attempt":false
                    }
                ]
            }
        }
    }
    
    return await Problem.aggregate([
        {
            $lookup:{
                from:'category',
                localField:'category_id',
                foreignField:'_id',
                as:"category"
            }
        },
        {
            $match:{
                "category.name":categoryName
            }
        },
        {
            $project:{
                category:0
            }
        },
        {
            $lookup:{
                from:'attempt',
                localField:'_id',
                foreignField:'problemId',
                pipeline:[
                    {
                        $match:{
                            userId: new mongoose.Types.ObjectId( user_id)
                        }
                    }
                ],
                as:"attempt"
            }
        },
        {
            $addFields:{
                attempt: { 
                    $cond: {
                        if: { $eq: ["$attempt",[] ] },
                        then: "$$REMOVE", // Deletes the field completely
                        else: {$arrayElemAt: ["$attempt.state", 0] }
                    }
                }
            }
        },
        {
            ...filterStage
        }
    ]).sort("pNumber")
}