import express from 'express'
import { authRoute } from './modules/auth/auth.route'
import globalErrorHandler from './middleware/error.middleware'
import { eventRoute } from './modules/event/event.route'

const app = express()

//* Middlewares
app.use(express.json())


//* Routes
app.use('/api/v1/auth', authRoute)
app.use('/api/v1/auth', authRoute)
app.use('/api/v1/events', eventRoute)


//* Error Handler
app.use(globalErrorHandler)


// app.get('/', (req, res) => {
//   res.send('Hello World!')
// })

export default app