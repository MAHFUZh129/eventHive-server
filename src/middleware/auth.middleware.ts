import type { NextFunction, Request, Response } from "express"
import { AppError } from "../utils/appError"
import jwt from 'jsonwebtoken';
import config from "../config/env";

const auth = (...roles: string[]) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            // console.log('From Auth',req.headers.authorization);
            const authHeaders = req.headers.authorization
            const token = authHeaders?.startsWith("Bearer ") ? authHeaders.split(' ')[1] : authHeaders

            if(!token){
                throw new AppError(401, "Token is required")
            }

            const decoded = jwt.verify(token,config.jwtSecret)

            console.log(decoded);

            if(!decoded){
                throw new AppError(401, " is required")
            }



            next()

        } catch (error) {
            next(error)
        }
    }
}

export default auth