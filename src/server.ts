import app from "./app";
import config from "./config/env";
import initDB from "./config/initDB";
const port = config.port


const startServer = () => {

    initDB()

    app.listen(port, () => {
        console.log(`The Server is running on port ${port} !!`);
    })
}

startServer()

