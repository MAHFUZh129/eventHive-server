import bcrypt from "bcryptjs";
import pool from "../../config/db";
import type { IUser } from "./auth.interface"
import { AppError } from "../../utils/appError";
import jwt from 'jsonwebtoken'
import config from "../../config/env";

const signUp = async (payLoad: IUser) => {



    const { name, email, password, role } = payLoad

    if (!name || name.trim() === '') {
        throw new AppError(400, 'Name is required');
    }

    if (!email || email.trim() === '') {
        throw new AppError(400, 'Email is A must')
    }

    const existingUser = await pool.query(`
        SELECT * FROM users
        WHERE email=$1
        `, [email])

    if (existingUser.rows.length > 0) {
        throw new AppError(409, 'Email already registered')
    }


    const hashedPassword = await bcrypt.hash(password, 10)

    const result = await pool.query(`
        INSERT INTO users(name,email,password,role)
        VALUES($1, $2, $3, COALESCE($4, 'attendee'))
        RETURNING *   
        `, [name, email, hashedPassword, role]
    )

    delete result.rows[0].password
    return result.rows[0]
}

const signIn = async (payLoad: { name: string, email: string, password: string, role: string }) => {

    const { name, email, password, role } = payLoad;

    if (!name || name.trim() === '') {
        throw new AppError(400, 'Name is required');
    }

    if (!email || email.trim() === '') {
        throw new AppError(400, 'Email are required');

    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
        throw new AppError(400, 'Invalid email addresss');
    }

    if (!password || password.trim() === '') {
        throw new AppError(400, "Password are required");
    }

    if (role && !['attendee', 'organizer'].includes(role)) {
        
        throw new AppError(400, 'Role must be attendee or organizer');
    }

    const user = await pool.query(`
        SELECT * FROM users 
        WHERE email= $1
        `, [email])


    if (user.rows.length === 0) {
        throw new AppError(401, 'Invalid email or password')

    }

    const matchedPassword = await bcrypt.compare(password, user.rows[0].password)

    if (!matchedPassword) {
        throw new AppError(401, "Invalid Email or Password")
    }

    const jwtPayload = {
        id: user.rows[0].id,
        role: user.rows[0].role
    }

    const token = jwt.sign(jwtPayload, config.jwtSecret, { expiresIn: config.jwtExpiresIn })

    delete user.rows[0].password

    return { token, user: { id: user.rows[0].id, name: user.rows[0].name, email: user.rows[0].email, role: user.rows[0].role } }

}



export const authService = {
    signUp,
    signIn,

}

