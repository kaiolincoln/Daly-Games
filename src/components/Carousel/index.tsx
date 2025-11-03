"use client"
import { useEffect, useMemo, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { GameProps } from "@/src/utils/types/game"

interface CarouselProps {
  items: GameProps[]
  autoPlayMs?: number
  maxItems?: number
}

export function Carousel({ items, autoPlayMs = 5000, maxItems = 6 }: CarouselProps) {
  const visibleItems = useMemo(() => items.slice(0, maxItems), [items, maxItems])
  const [index, setIndex] = useState(0)
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    if (visibleItems.length <= 1) return
    timerRef.current && window.clearInterval(timerRef.current)
    timerRef.current = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % visibleItems.length)
    }, autoPlayMs)
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current)
    }
  }, [visibleItems.length, autoPlayMs])

  if (!visibleItems.length) return null

  const current = visibleItems[index]

  return (
    <section className="w-full bg-black rounded-lg">
      <div className="w-full max-h-96 h-96 relative rounded-lg overflow-hidden">
        <div className="absolute z-20 bottom-0 p-3 flex justify-center items-center gap-2">
          <p className="font-bold text-xl text-white truncate max-w-[80vw]">{current.title}</p>
        </div>

        <Link href={`/game/${current.id}`} prefetch={false} className="block w-full h-full">
          <Image
            src={current.image_url}
            alt={current.title}
            priority={true}
            quality={100}
            fill={true}
            className="max-h-96 object-cover rounded-lg opacity-60 hover:opacity-100 transition-all duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 44vw"
          />
        </Link>

        {/* Dots */}
        {visibleItems.length > 1 && (
          <div className="absolute z-30 bottom-3 left-0 right-0 flex items-center justify-center gap-2">
            {visibleItems.map((_, i) => (
              <button
                key={i}
                aria-label={`Ir para slide ${i + 1}`}
                className={`h-2 w-2 rounded-full transition-all ${i === index ? "bg-white w-6" : "bg-white/50"}`}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}


