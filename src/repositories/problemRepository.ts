import { Category, Problem } from "../models/data.js";

export const fetchAllData = async ()=>{
    return await Problem.aggregate([
        {
            $lookup:{
                from:'category',
                localField:'category_id',
                foreignField:'_id',
                as:"category"
            }
        }
    ])
}

export const fetchProblemsByCategory = async (category_id:string)=>{
    return await Problem.find({category_id:category_id});
}

export const fetchCategories = ()=>{
   return Category.find({})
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
    ])
}