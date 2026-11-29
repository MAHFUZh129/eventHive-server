import path from "path"
import dotenv from 'dotenv'

dotenv.config({ path: path.join(process.cwd(), '.env') })

const config = {
    port: process.env.PORT,
    connection_string: process.env.DATABASE_URL,
    jwtSecret:process.env.JWT_SECRET as string,
    jwtExpiresIn:process.env.JWT_EXPIRES_IN as string,
}

export default config