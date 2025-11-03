import { Container } from "@/src/components/container";
import Image from "next/image";
import { FaShareAlt } from "react-icons/fa";
import { FavoriteCard } from "./components/favorite";
import { Metadata } from "next";
import { ShareButton } from "./components/ShareButton";

export const metadata: Metadata = {
  title: "Meu perfil - Daly Games sua plataforma de jogos!",
  description: "Perfil Kaio Lincoln | Daly Games sua plataforma de jogos!",
};

export default function Profile() {
  const userImg = "/user.png";

  return (
    <main className="w-full text-black">
      <Container>
        <section className="mt-8 mb-6 flex flex-col items-center justify-between relative gap-3 sm:flex-row rounded-xl bg-linear-to-r from-indigo-500/10 to-transparent p-4">
          <div className="w-full flex items-center gap-4 text-lg flex-col sm:flex-row justify-center sm:justify-normal">
            <Image
              src={userImg}
              alt="Imagem perfil do usuário"
              width={224}
              height={224}
              className="rounded-full w-56 h-56 object-cover ring-2 ring-indigo-400 shadow-xl transition-transform duration-200 hover:scale-105"
            />
            <h1 className="font-bold text-3xl sm:text-4xl">Kaio Lincoln</h1>
          </div>

          <div className="sm:absolute top-0 right-0 gap-3 flex items-center justify-center mt-2">
            <button className="bg-indigo-600 hover:bg-indigo-500 px-4 py-3 rounded-lg text-white transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-400" title="Configurações" aria-label="Configurações">
              Configurações
            </button>
            <ShareButton />
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          <div className="grow flex-wrap">
            <FavoriteCard />
          </div>

          <div className="grow flex-wrap">
            <FavoriteCard />
          </div>

          <div className="grow flex-wrap">
            <FavoriteCard />
          </div>
        </section>
      </Container>
    </main>
  );
}
