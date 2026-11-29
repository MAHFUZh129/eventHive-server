import type { Request, Response } from "express"
import { eventService } from "./event.service"

const createEvent = async(req:Request,res:Response) => {
     const result = await eventService.createEvent(req.body)
    
            res.status(201).json({
                success: true,
                message: "Event created successfully",
                data: result,
            })

}

export const eventController = {
    createEvent,
}