
import "dotenv/config";
import { PrismaClient } from "./generated/prisma/client";
import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});
const adapter = new PrismaPg(pool as any);
const prisma = new PrismaClient({ adapter });

const creatorId ="d8cfbdcd-2810-4335-ba19-2bba235ee43e"

const movies = [
  {
    title: "Inception",
    overview: "A thief enters dreams to steal secrets.",
    releaseYear: 2010,
    genres: ["Sci-Fi", "Action"],
    runtime: 148,
    posterUrl: "https://image.tmdb.org/t/p/inception.jpg",
    createdBy:creatorId
  },
  {
    title: "Interstellar",
    overview: "A team travels through a wormhole in space.",
    releaseYear: 2014,
    genres: ["Sci-Fi", "Drama"],
    runtime: 169,
    posterUrl: "https://image.tmdb.org/t/p/interstellar.jpg",
    createdBy:creatorId
  },
  {
    title: "The Dark Knight",
    overview: "Batman faces Joker in Gotham.",
    releaseYear: 2008,
    genres: ["Action", "Crime"],
    runtime: 152,
    posterUrl: "https://image.tmdb.org/t/p/darkknight.jpg",
    createdBy:creatorId
  },
  {
    title: "Avengers: Endgame",
    overview: "Heroes assemble to defeat Thanos.",
    releaseYear: 2019,
    genres: ["Action", "Superhero"],
    runtime: 181,
    posterUrl: "https://image.tmdb.org/t/p/endgame.jpg",
    createdBy:creatorId
  },
  {
    title: "3 Idiots",
    overview: "Three friends navigate college life.",
    releaseYear: 2009,
    genres: ["Comedy", "Drama"],
    runtime: 170,
    posterUrl: "https://image.tmdb.org/t/p/3idiots.jpg",
    createdBy:creatorId
  },
  {
    title: "Dangal",
    overview: "A father trains his daughters in wrestling.",
    releaseYear: 2016,
    genres: ["Biography", "Sport"],
    runtime: 161,
    posterUrl: "https://image.tmdb.org/t/p/dangal.jpg",
    createdBy:creatorId
  },
  {
    title: "KGF Chapter 1",
    overview: "A man rises in the gold mafia.",
    releaseYear: 2018,
    genres: ["Action", "Drama"],
    runtime: 156,
    posterUrl: "https://image.tmdb.org/t/p/kgf1.jpg",
    createdBy:creatorId
  },
  {
    title: "Bahubali: The Beginning",
    overview: "A man discovers his royal heritage.",
    releaseYear: 2015,
    genres: ["Action", "Fantasy"],
    runtime: 159,
    posterUrl: "https://image.tmdb.org/t/p/bahubali.jpg",
    createdBy:creatorId
  },
  {
    title: "Pushpa: The Rise",
    overview: "A laborer rises in red sandalwood smuggling.",
    releaseYear: 2021,
    genres: ["Action", "Crime"],
    runtime: 179,
    posterUrl: "https://image.tmdb.org/t/p/pushpa.jpg",
    createdBy:creatorId
  },
  {
    title: "RRR",
    overview: "Two revolutionaries fight British rule.",
    releaseYear: 2022,
    genres: ["Action", "Drama"],
    runtime: 182,
    posterUrl: "https://image.tmdb.org/t/p/rrr.jpg",
    createdBy:creatorId
  },
];

const main=async ()=>{
    console.log("in ")

    for(const movie of movies){
        await prisma.movie.create({
            data:movie,
        })
        console.log(':create:: ',movie.title );
    }
        console.log(':success:: ', );

}

main().catch((err)=>{
    console.log(err);
    process.exit(1)
}).finally(async()=>{
    await prisma.$disconnect()
})