import { prisma } from "../config/db"

const addToWatchlist = async (req:any,res:any)=>{
    const {movieId, status, rating, notes,userId}=req.body

    const movie = await prisma.movie.findUnique({
        where:{id:movieId}
    })

    if(!movie){
        return res.status(401).json({error:"Movie not found"})
    }

    const existingInWatchlist = await prisma.watchlistItem.findUnique({
        where:{userId_movieId:{
                userId:req.user.id,
                movieId:movieId
            }}
    })
      if(existingInWatchlist){
        return res.status(401).json({error:"Movie already in watch list"})
    }

    const watchlistItem=await prisma.watchlistItem.create({
        data:{
            userId:req.user.id,
            movieId,
            status:status || "PLANNED",
            rating,
            notes
        }
    })
res.status(201).json({
    status:"success",
    data:{
        watchlistItem
    }
})
} 

export {addToWatchlist}