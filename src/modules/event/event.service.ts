import pool from "../../config/db"
import type { IEvent } from "./event.interface"

const createEvent = async (payLoad: IEvent) => {

    // console.log('From CreateEvent',payLoad);
    const { title, description, category, date, location, total_seats, price,available_seats,organizer_id } = payLoad

    const result = await pool.query(`
        INSERT INTO Events(title, description, category, date, location, total_seats,available_seats, price, organizer_id)
        VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9)
        RETURNING *
        `, [title, description, category, date, location, total_seats,available_seats, price, organizer_id])

    return result.rows[0]

}

export const eventService = {
    createEvent,
}