import express from 'express'
import { config } from "dotenv"
import moviesRoutes from "./routes/moviesRoutes"
import authRoutes from "./routes/authRoutes"
import watchlistRoutes from "./routes/watchlistRoutes"

config()

const app = express()

app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.use("/movies", moviesRoutes)
app.use("/auth", authRoutes)
app.use("/watchlist", watchlistRoutes)

const PORT = 5001

app.listen(PORT, () => {
    console.log(`hello from server.js at port at ${PORT}`)
 })

