import pool from "../../config/db"
import type { IEvent } from "./event.interface"

const createEvent = async (payLoad: IEvent, organizer_id: number) => {

    // console.log('From CreateEvent',payLoad);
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

export const eventService = {
    createEvent,
    getAllEvent
}