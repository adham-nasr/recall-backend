import type {  Request, Response, NextFunction } from 'express';
import type { AuthenticationRequest, JwtPayload } from '../types.js';
import { fetchStats } from '../repositories/statsRepository.js';
import { fetchCategories } from '../repositories/problemRepository.js';

export const getStats = async(request:AuthenticationRequest , response:Response , next:NextFunction)=>{
    const userPaylod:JwtPayload = request.userPayload!;
    
    const [stats,categoryStats] = await Promise.all([fetchStats(userPaylod.id) , fetchCategories()])
    console.log(stats)
    console.log("------------------------")
    console.log(stats)
    if(!stats)
        return response.status(204).send()
    return response.status(200).json({attemptsStats:stats,categoryStats:categoryStats})
}



