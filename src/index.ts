import express from "express"
import connectDb from "./config/db"
import { config } from "dotenv"
import errorHandler from "./utils/errorHandler"
import cookieParser from "cookie-parser"
import cors from "cors"
import authRoutes from "./routes/auth.routes"
import profileRoute from "./routes/user.route"
const app = express()
config()

app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin: process.env.ORIGIN!,
    credentials: true
}))


app.use("/api/auth", authRoutes)
app.use("/api/user",profileRoute)







app.use(errorHandler)
connectDb().then(
    () => {
        const PORT = process.env.PORT || 3000
        app.listen(PORT, () => console.log("server running!"))
    }
).catch(
    (err) => { console.log("Someting went wrong", err) }
)
