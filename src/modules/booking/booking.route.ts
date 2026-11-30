import { Router } from "express";
import { bookingController } from "./booking.controller";
import auth from "../../middleware/auth.middleware";

const router = Router()

router.post('/', auth('attendee', 'organizer'), bookingController.bookEvent)
router.get('/', auth(), bookingController.getUserBookings)
router.patch('/:id/cancel', auth(), bookingController.cancelOwnBooking)

export const bookingRoute = router