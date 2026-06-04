import type {  Request, Response, NextFunction } from 'express';
import type { AuthenticationRequest, JwtPayload } from '../types.js';
import type { AttemptType } from '../models/attempt.js';
import { fetchAllAttempts, upsertAttempt } from '../repositories/attemptRepository.js';

export const getAttempts = async(request:AuthenticationRequest , response:Response , next:NextFunction)=>{
    const userPaylod:JwtPayload = request.userPayload!;

    const attempts = await fetchAllAttempts(userPaylod.id);
    if(!attempts || !attempts.length)
        return response.status(204).send()
    return response.status(200).json(attempts)
}

export const postAttempt = async(request:AuthenticationRequest , response:Response , next:NextFunction)=>{
    const userPaylod:JwtPayload = request.userPayload!;
    const attempt:AttemptType = request.body

    console.log("Attempt >...") 
    console.log(attempt)

    const res = await upsertAttempt(userPaylod.id,attempt)
    if(res.acknowledged)
        return response.status(201).send()
    return response.status(400).send()
}

