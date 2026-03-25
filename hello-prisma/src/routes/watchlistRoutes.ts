import express from "express"
import { addToWatchlist } from "../controllers/watchlistControler"

const router = express.Router()

router.post("/",addToWatchlist)


export default router