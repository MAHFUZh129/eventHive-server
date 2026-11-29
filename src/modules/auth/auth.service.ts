import bcrypt from "bcryptjs";
import pool from "../../config/db";
import type { IUser } from "./auth.interface"
import { AppError } from "../../utils/appError";
import jwt from 'jsonwebtoken'
import config from "../../config/env";

const signUp = async (payLoad: IUser) => {

    // console.log('From Service',payLoad);
    // TODO 1.Request Validation
    // TODO 2.Duplicate Email Check
    // TODO 3.Password Hashing
    // TODO 4.Create User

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

const signIn = async (payLoad: { email: string, password: string }) => {

    // console.log('From Service', payLoad);
    const { email, password } = payLoad

    if (!email || email.trim() === '') {
        throw new AppError(400, 'Email are required');
    }

    if (!password || password.trim() === '') {
        throw new AppError(400, "Password are required");
    }

    const user = await pool.query(`
        SELECT * FROM users 
        WHERE email= $1
        `, [email])

    // console.log('From Service', user);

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

    const accessToken = jwt.sign(jwtPayload, config.jwtSecret, { expiresIn: '1d' })

    delete user.rows[0].password
    return { accessToken, user: user.rows[0] }

}



export const authService = {
    signUp,
    signIn,

}

