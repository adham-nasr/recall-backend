import type {  Request, Response, NextFunction } from 'express';
import { verify } from 'node:crypto';
import { verifyToken } from '../utils/jwt.js';
import { fetchUserByEmail } from '../repositories/userRepository.js';
import type { AuthenticationRequest, JwtPayload, OptionalAuthRequest } from '../types.js';

export const optinalAuthMiddleware = async(request:OptionalAuthRequest , response:Response , next:NextFunction)=>{
    try{
        let {authorization} = request.headers
        const token = authorization?.split(" ")[1]
        if(!token)
            request.userPayload = null;
        else
        {
            console.log("Hello")
            const userPayload = verifyToken(token);
            request.userPayload = userPayload
        }
        next()
    }catch(e){
        console.log("Error at optionalAuth , " , e)
        return response.status(500).send("server error ... ")
    }
    
}