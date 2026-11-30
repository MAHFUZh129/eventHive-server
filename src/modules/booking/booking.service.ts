import pool from "../../config/db";
import { AppError } from "../../utils/appError";
import type { IBooking } from "./booking.interface";

const bookEvent = async (payload: IBooking, userId: number) => {

    const event = await pool.query(`
        SELECT * FROM events 
        WHERE id=$1
        `, [payload.event_id])

    if (event.rows.length === 0) {
        throw new AppError(404, 'Event Not Found')
    }

    if (event.rows[0].organizer_id === userId) {
        throw new AppError(403, 'Organizers cannot book their own events')
    }

    if (event.rows[0].organizer_id === userId) {
        throw new AppError(403, 'Organizers cannot book their own events')
    }

    console.log(event.rows[0]);
    const currentDate = new Date()
    const eventDate = new Date(event.rows[0].date)

    if (eventDate < currentDate) {
        throw new AppError(400, "Event date has already passed")
    }

    if (event.rows[0].available_seats < payload.tickets_booked) {
        throw new AppError(400, "Sold Out")
    }

    const total_price = event.rows[0].price * payload.tickets_booked

    const decrementSeats = await pool.query(`
        UPDATE events
        SET available_seats = available_seats - $1
        WHERE id =$2
        `, [payload.tickets_booked, payload.event_id])

    const result = await pool.query(`
            INSERT INTO bookings(event_id, attendee_id,tickets_booked, total_price)
            VALUES($1, $2, $3, $4)
            RETURNING *
            `, [payload.event_id, userId, payload.tickets_booked, total_price])

    return result.rows[0]
}

const getUserBookings = async (userId: number) => {

    const bookingResult = await pool.query(`
          SELECT bookings.id,
            bookings.tickets_booked,
            bookings.total_price,
            bookings.status,
            bookings.created_at,
            events.id AS event_id,
            events.title,
            events.date,
            events.location

        FROM bookings JOIN events
        ON bookings.event_id = events.id
        WHERE bookings.attendee_id = $1
        ORDER BY bookings.created_at DESC
    `, [userId])

    const result = bookingResult.rows.map((booking) => {
        return {
            id: booking.id,
            event: {
                id: booking.event_id,
                title: booking.title,
                date: booking.date,
                location: booking.location
            },
            tickets_booked: booking.tickets_booked,
            total_price: booking.total_price,
            status: booking.status,
            created_at: booking.created_at,
        }

    })

    return result
}
export const bookingService = {
    bookEvent,
    getUserBookings
}