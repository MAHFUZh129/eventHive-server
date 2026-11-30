import type { Request, Response } from "express"
import { eventService } from "./event.service"

const createEvent = async (req: Request, res: Response) => {

    const organizer_id = req.user?.id;
    const result = await eventService.createEvent(req.body, organizer_id)

    res.status(201).json({
        success: true,
        message: "Event created successfully",
        data: result,
    })

}

const getAllEvent = async (req: Request, res: Response) => {

    const result = await eventService.getAllEvent(req.query.search as string)

    res.status(200).json({
        success: true,
        message: "Events retrieved successfully",
        data: result,
    })

}

export const eventController = {
    createEvent,
    getAllEvent
}