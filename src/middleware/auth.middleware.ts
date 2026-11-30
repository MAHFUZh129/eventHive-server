import type { NextFunction, Request, Response } from "express"
import { AppError } from "../utils/appError"
import jwt, { type JwtPayload } from 'jsonwebtoken';
import config from "../config/env";
import pool from "../config/db";

const auth = (...roles: string[]) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            // console.log('From Auth',req.headers.authorization);
            const authHeaders = req.headers.authorization
            const token = authHeaders?.startsWith("Bearer ") ? authHeaders.split(' ')[1] : authHeaders

            if (!token) {
                throw new AppError(401, "Token is required")
            }

            const decoded = jwt.verify(token, config.jwtSecret) as JwtPayload


            const user = await pool.query(`
                SELECT * FROM users 
                WHERE id= $1 
                `, [decoded.id])


            if (user.rowCount === 0) {
                throw new AppError(404, 'User Not Found')
            }

            const currentUser = user.rows[0];

            if (roles.length > 0 && !roles.includes(currentUser.role)) {
                throw new AppError(403, "You do not have permission to create");
            }

            req.user=decoded

            next()

        } catch (error) {
            next(error)
        }
    }
}

export default auth