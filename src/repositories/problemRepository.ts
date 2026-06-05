import { Category, Problem } from "../models/data.js";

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
    ])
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