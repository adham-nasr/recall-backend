import type {  Request, Response, NextFunction } from 'express';
import { fetchAllData , fetchAllProblems, fetchCategories, fetchProblemsByCategory } from '../repositories/problemRepository.js';
import { Data } from '../models/data.js';
export const getAllData = async (request:Request , response:Response , next:NextFunction)=>{
    const data= await fetchAllData()
    console.log("Data  ::::: ")
    console.log(data)
    let temp:any = {}
    for(let entry of data)
    {
        temp[entry.category] = {
            "id":entry.id,
            "size":entry.problems.length,
            "problems":entry.problems
        }
    }
    response.status(200).json(temp)
}


export const getAllProblems = async (request:Request , response:Response , next:NextFunction)=>{
    const data = await fetchAllProblems()
    response.status(200).json(data)
}

export const getCategories = async(request:Request , response:Response , next:NextFunction)=>{
    const data = await fetchCategories()
    console.log("Categories ")
    console.log(data)
    response.status(200).json(data)
}


export const getProblemsByCategory = async(request:Request , response:Response , next:NextFunction)=>{
    const category:string = String(request.params.category)
    const data = await fetchProblemsByCategory(category)
    response.status(200).json(data)
}