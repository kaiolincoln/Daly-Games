import { Container } from "../components/container";
import { GameProps } from '../utils/types/game'
import Image from "next/image";
import Link from 'next/link'
import { Input } from "../components/input";
import { GameCard } from "../components/GameCard";
import { Carousel } from "../components/Carousel";

import { BsArrowRightSquare } from 'react-icons/bs'


async function getDalyGame(){
  try{
    const res = await fetch(`${process.env.NEXT_API_URL}/next-api/?api=game_day`, { next: { revalidate: 320 } })
    return res.json();
  }catch(err){
    throw new Error("Failed to fetch data")
  }
}

async function getGamesData(){
  try{
    const res = await fetch(`${process.env.NEXT_API_URL}/next-api/?api=games`, { next: { revalidate: 320 } })
    return res.json();
  }catch(err){
    throw new Error("Failed to fetch data")
  }
}

export default async function Home() {
  const dalyGame: GameProps = await getDalyGame();
  const data: GameProps[] = await getGamesData();
 

  return (
    <main className="w-full">
      <Container>
        <h1 className="text-center font-bold text-xl mt-8 mb-5">Separamos jogos exclusivos pra você</h1>
        <Carousel items={[dalyGame, ...data]} autoPlayMs={5000} maxItems={6} />

        <Input/>

        <h2 className="text-lg font-bold mt-8 mb-5">
          Jogos para conhecer
        </h2>

        <section className="grid gap-7 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 ">
          {data.map( (item) => (
            <GameCard key={item.id} data={item} />
          ))}
        </section>

      </Container>
    </main>
  )
}