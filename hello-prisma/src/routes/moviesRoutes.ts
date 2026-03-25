import express from "express"

const router = express.Router()

router.get("/hello", (req, res) => {
    res.json({ message: "movies msg form the moviesRoutes.js" })
})

router.get("/list", (req, res) => {
    res.json([
        { id: 1, title: "Inception" },
        { id: 2, title: "Interstellar" }
    ])
})

router.get("/:id", (req, res) => {
    const movieId = req.params.id
    res.json({ message: `Getting movie ${movieId}` })
})


export default router