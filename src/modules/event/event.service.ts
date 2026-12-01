import pool from "../../config/db"
import { AppError } from "../../utils/appError"
import type { IEvent } from "./event.interface"

const createEvent = async (payLoad: IEvent, organizer_id: number) => {

    const { title, description, category, date, location, total_seats, price, available_seats } = payLoad

    const result = await pool.query(`
        INSERT INTO Events(title, description, category, date, location, total_seats,available_seats, price, organizer_id)
        VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9)
        RETURNING *
        `, [title, description, category, date, location, total_seats, available_seats, price, organizer_id])

    return result.rows[0]

}

const getAllEvent = async (search?: string) => {

    let result

    if (search) {
        result = await pool.query(`
            SELECT * FROM events
            WHERE  title ILIKE $1 OR description ILIKE $1
            ORDER BY created_at DESC
            `, [`%${search}%`])

    } else {
        result = await pool.query(`
        SELECT * FROM events
        ORDER BY created_at DESC
        `)
    }

    return result.rows



}


const getSingleEvent = async (id: number) => {


    const result = await pool.query(`
        SELECT events.*,
         users.id AS organizer_user_id,
         users.name AS organizer_name,
         users.email AS organizer_email
        FROM events JOIN users
        ON events.organizer_id=users.id
        WHERE events.id= $1
        `, [id])

    const event = result.rows[0]

    if (!event) {
        throw new AppError(404, "Event Not Found")
    }


    const { organizer_user_id, organizer_name, organizer_email, created_at, updated_at, ...eventData } = event


    return {
        ...eventData,
        organizer: {
            id: organizer_user_id,
            name: organizer_name,
            email: organizer_email
        },
        created_at,
        updated_at
    }
}



const updateEvent = async (id: number, payLoad: any, userId: number) => {

    const allowedFields = [
        "title",
        "description",
        "category",
        "date",
        "location",
        "total_seats",
        "price"
    ]

    const fields = Object.keys(payLoad)
    if (fields.length === 0) {
        throw new AppError(400, "Request body cannot be empty")
    }

    const invalidFeilds = fields.filter((f) => !allowedFields.includes(f))

    if (invalidFeilds.length > 0) {
        throw new AppError(400, "Invalid update fields")
    }

    const result = await pool.query(`
    SELECT* FROM events
    WHERE id=$1
    `, [id])

    if (result.rows.length === 0) {
        throw new AppError(404, "Event Not Found")
    }

    const event = result.rows[0]

    if ((event.organizer_id) !== userId) {
        throw new AppError(403, "You are not the owner of this event")
    }

    let availableSeats
    if (payLoad.total_seats !== undefined) {

        const soldResult = await pool.query(`
                   SELECT COALESCE(SUM(tickets_booked), 0) AS sold
                   FROM bookings
                   WHERE event_id = $1
                   AND status = 'confirmed'
                   `, [id])

        const sold = Number(soldResult.rows[0].sold)

        availableSeats = payLoad.total_seats - sold

        if (availableSeats < 0) {
            throw new AppError(400, "Total seats cannot be less than sold tickets")
        }
    }


    const updateFields: string[] = []
    const values: any[] = []

    for (const field of fields) {
        values.push(payLoad[field])
        updateFields.push(`${field}=$${values.length}`)
    }


    if (availableSeats !== undefined) {
        values.push(availableSeats)

        updateFields.push(`available_seats = $${values.length}`)
    }

    values.push(id)

    const updateEvent = await pool.query(`
        UPDATE events
        SET ${updateFields.join(', ')},
             updated_at = NOW()
        WHERE id =$${values.length}
        RETURNING *
       `, values)





    return updateEvent.rows[0]

}


const deleteEvent = async (id: number, userId: number) => {

    const result = await pool.query(`
    SELECT * FROM events
    WHERE id = $1
`, [id])

    if (result.rows.length === 0) {
        throw new AppError(404, "Event Not Found")
    }

    const event = result.rows[0]

    if (event.organizer_id !== userId) {
        throw new AppError(403, "You are not the owner of this event")
    }

    const bookingResult = await pool.query(`
    SELECT * FROM bookings
    WHERE event_id = $1
    AND status = 'confirmed'
`, [id])

    if (bookingResult.rows.length > 0) {
        throw new AppError(400, "Cannot delete event with confirmed bookings")
    }

    const eventDelete = await pool.query(`
    DELETE FROM events
    WHERE id = $1
`, [id])

    return null

}


export const eventService = {
    createEvent,
    getAllEvent,
    getSingleEvent,
    updateEvent,
    deleteEvent
}