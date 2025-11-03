import { GameProps } from '@/src/utils/types/game'
import { Container } from '@/src/components/container'
import { Input } from '@/src/components/input'
import { GameCard } from '@/src/components/GameCard'

async function getData(title: string){
  try{
    const decodedTitle = decodeURIComponent(title);
    const res = await fetch(`${process.env.NEXT_API_URL}/next-api/?api=game&title=${decodedTitle}`)
    return res.json();
  }catch(err){
    console.error("Falha ao buscar dados do jogo:", err);
    return null;
  }
}

export default async function Search({ 
  params 
}: { 
  params: Promise<{ title: string }> 
}){
  const { title } = await params;
  const games: GameProps[] = await getData(title);

  return(
    <main className="w-full text-black">
      <Container>
        <Input/>

        <h1 className="font-bold text-xl mt-8 mb-5">Veja o que encontramos na nossa base:</h1>

        {(!games || games.length === 0) && (
          <p>Esse jogo não foi encontrado!...</p>
        )}

        <section className="grid gap-7 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 ">
          {games && games.map( (item) => (
            <GameCard key={item.id} data={item} />
          ))}
        </section>

      </Container>
    </main>
  )
}