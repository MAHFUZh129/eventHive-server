import type { Request, Response } from "express"
import { eventService } from "./event.service"
import { AppError } from "../../utils/appError"

const createEvent = async (req: Request, res: Response) => {

    const organizer_id = req.user!.id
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
const getSingleEvent = async (req: Request, res: Response) => {

    const id = Number(req.params.id)

    if (!Number.isInteger(id) || id <= 0) {
        throw new AppError(400, "Invalid event ID")
    }

    const result = await eventService.getSingleEvent(id)

    res.status(200).json({
        success: true,
        message: "Event retrieved successfully",
        data: result,
    })

}
const updateEvent = async (req: Request, res: Response) => {

    const id = Number(req.params.id)

    if (!Number.isInteger(id) || id <= 0) {
        throw new AppError(400, "Invalid event ID")
    }

    const result = await eventService.updateEvent(id, req.body, req.user!.id)

    res.status(200).json({
        success: true,
        message: "Event updated successfully",
        data: result,
    })
}
const deleteEvent = async (req: Request, res: Response) => {

    const id = Number(req.params.id)

    if (!Number.isInteger(id) || id <= 0) {
        throw new AppError(400, "Invalid event ID")
    }

    const result = await eventService.deleteEvent(id,req.user!.id)

    res.status(200).json({
        success: true,
        message: "Event deleted successfully",
        data: result,
    })
}

export const eventController = {
    createEvent,
    getAllEvent,
    getSingleEvent,
    updateEvent,
    deleteEvent
}