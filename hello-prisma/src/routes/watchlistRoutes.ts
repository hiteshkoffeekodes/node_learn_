import express from "express"
import { addToWatchlist } from "../controllers/watchlistControler"
import { authMiddleware } from "../middleware/authMiddleware"

const router = express.Router()

router.use(authMiddleware)

router.post("/",addToWatchlist)


export default router