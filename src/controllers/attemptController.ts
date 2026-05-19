import type {  Request, Response, NextFunction } from 'express';

export const getAttempts = async(request:Request , response:Response , next:NextFunction)=>{
    return response.send("Attempt 1")
}
