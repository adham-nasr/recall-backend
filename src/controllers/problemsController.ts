import type {  Request, Response, NextFunction } from 'express';
import { fetchAllData , fetchAllProblems, fetchAllProblemsAndAttempts, fetchCategories, fetchProblemsByCategory, fetchProblemsByCategoryAndAttempts } from '../repositories/problemRepository.js';
import type { OptionalAuthRequest } from '../types.js';
import { practiceCriterias, type practiceCriteria } from '../utils/constants.js';
export const getAllData = async (request:Request , response:Response , next:NextFunction)=>{
    const data= await fetchAllData()
    console.log("Data  ::::: ")
    console.log(data)
    // let temp:any = {}
    // for(let entry of data)
    // {
    //     temp[entry.category] = {
    //         "id":entry.id,
    //         "size":entry.problems.length,
    //         "problems":entry.problems
    //     }
    // }
    response.status(200).json(data)
}


export const getAllProblems = async (request:OptionalAuthRequest , response:Response , next:NextFunction)=>{
    const {criteria } : {criteria? : string|undefined} = request.query 
    const {userPayload} = request
    if(!criteria || criteria===practiceCriterias.ALL || !userPayload)
    {
        const data = await fetchAllProblems()
        return response.status(200).json(data)
    }
    const data = await fetchAllProblemsAndAttempts(criteria as practiceCriteria,userPayload.id)
    return response.status(200).json(data)
}

export const getCategories = async(request:OptionalAuthRequest , response:Response , next:NextFunction)=>{
    const data = await fetchCategories()
    console.log("Categories ")
    console.log(data)
    response.status(200).json(data)
}


export const getProblemsByCategory = async(request:OptionalAuthRequest , response:Response , next:NextFunction)=>{
    const category:string = String(request.params.category)
    const {criteria } : {criteria? : string|undefined} = request.query 
    const {userPayload} = request
    if(!criteria || criteria===practiceCriterias.ALL || !userPayload)
    {
        const data = await fetchProblemsByCategory(category)
        return response.status(200).json(data)
    }
    const data = await fetchProblemsByCategoryAndAttempts(category,criteria as practiceCriteria,userPayload.id)
    return response.status(200).json(data)
    }