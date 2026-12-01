import type { Request, Response } from "express"
import { bookingService } from "./booking.service"

const bookEvent = async (req: Request, res: Response) => {

    const userId= req.user!.id
    
    const result = await bookingService.bookEvent(req.body,userId)

    res.status(201).json({
        success: true,
        message: "Tickets booked successfully",
        data: result,
    })
}

const getUserBookings = async (req: Request, res: Response) => {

    const result = await bookingService.getUserBookings(req.user!.id)

    res.status(200).json({
        success: true,
        message: "Bookings retrieved successfully",
        data: result,
    })
}

const cancelOwnBooking = async (req: Request, res: Response) => {

    const id = Number(req.params.id)
    const result = await bookingService.cancelOwnBooking(id,req.user!.id)

    res.status(200).json({
        success: true,
        message: "Booking cancelled successfully",
        data: result,
    })
}

export const bookingController = {
    bookEvent,
    getUserBookings,
    cancelOwnBooking
}