import { Router } from "express";
import { eventController } from "./event.controller";
import auth from "../../middleware/auth.middleware";

const router = Router()

router.post('/', auth('organizer'), eventController.createEvent)
router.get('/', eventController.getAllEvent)

export const eventRoute = router