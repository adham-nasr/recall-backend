import type {  Request, Response, NextFunction } from 'express';
import db from '../db.js';
import { fetchAllData , fetchAllProblems, fetchCategories, fetchProblemsByCategory } from '../repository.js';
export const getAllData = async (request:Request , response:Response , next:NextFunction)=>{
    const data = await fetchAllData()
    console.log("Data  ::::: ")
    console.log(data)
    let temp:any = {}
    for(let categorySet of data)
    {
        temp[categorySet.category] = {
            "id":categorySet.id,
            "size":categorySet.problems.length,
            "problems":categorySet.problems
        }
    }
    response.json(temp).status(200)
}

export const getAllProblems = async (request:Request , response:Response , next:NextFunction)=>{
    const data = await fetchAllProblems()
    response.json(data).status(200)
}

export const getCategories = async(request:Request , response:Response , next:NextFunction)=>{
    const data = await fetchCategories()
    console.log("Categories ")
    console.log(data)
    response.json(data).status(200)
}


export const getProblemsByCategory = async(request:Request , response:Response , next:NextFunction)=>{
    const category:string = String(request.params.category)
    const data = await fetchProblemsByCategory(category)
    response.json(data).status(200)
}