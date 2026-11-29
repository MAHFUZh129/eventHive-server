import type { Request, Response } from "express"
import { authService } from "./auth.service"

const signUp = async (req: Request, res: Response) => {
  
    //  console.log('From controller',req.body);

        const result = await authService.signUp(req.body)

        res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: result,
        })
}

const signIn = async (req: Request, res: Response) => {
  
    //  console.log('From controller',req.body);

        const result = await authService.signIn(req.body)

        res.status(200).json({
            success: true,
            message: "Login successful",
            data: result,
        })
}



export const authController = {
    signUp,
    signIn,
}