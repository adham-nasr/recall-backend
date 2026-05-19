import type {  Request, Response, NextFunction } from 'express';
import { verify } from 'node:crypto';
import { verifyToken } from '../utils/jwt.js';
import { fetchUserByEmail } from '../repositories/userRepository.js';
import type { AuthenticationRequest, JwtPayload } from '../types.js';

export const authenticationMiddleware = async(request:AuthenticationRequest , response:Response , next:NextFunction)=>{
    try{
        let {authorization} = request.headers
        const token = authorization?.split(" ")[1]
        if(!token)
            return response.status(401).json({message:"Unauthenticated"})
        const userPayload = verifyToken(token);
        request.userPayload = userPayload
        next()
    }catch(e){
        return response.status(401).send("Unauthenticated")
    }
    
}