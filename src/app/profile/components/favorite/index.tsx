"use client"
import { useState } from 'react'
import { FiEdit, FiX, FiPlusCircle } from 'react-icons/fi'

export function FavoriteCard() {
  const [input, setInput] = useState("")
  const [showInput, setShowInput] = useState(false);
  const [gameName, setGameName] = useState("")

  function handleSave() {
    const value = input.trim()
    if (value !== "") {
      setGameName(value)
      setShowInput(false)
      setInput("")
    }
  }

  function handleCancel() {
    setShowInput(false)
    setInput("")
  }


  return (
    <div className="w-full bg-gray-900/80 backdrop-blur-sm border border-white/10 p-4 min-h-[180px] text-white rounded-lg flex justify-between flex-col shadow-lg transition-all duration-200 hover:shadow-xl">
      {showInput ? (
        <div className="flex items-center justify-center gap-3">
          <input
            className="w-full rounded-md h-10 text-black px-3 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            type="text"
            placeholder="Digite o nome do jogo"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            autoFocus
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSave()
              if (e.key === 'Escape') handleCancel()
            }}
          />
          <button
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-2 rounded-md disabled:opacity-60 disabled:cursor-not-allowed"
            onClick={handleSave}
            disabled={input.trim() === ""}
            aria-label="Salvar jogo favorito"
          >
            Salvar
          </button>
          <button
            className="px-3 py-2 rounded-md border border-white/20 hover:bg-white/10"
            onClick={handleCancel}
            aria-label="Cancelar edição"
            title="Cancelar"
          >
            <FiX size={20} className="text-white" />
          </button>
        </div>
      ) : (
        <button
          className="self-start hover:scale-110 duration-200 transition-all"
          onClick={() => { setShowInput(true); setInput(gameName) }}
          aria-label="Editar jogo favorito"
          title="Editar"
        >
          <FiEdit size={24} className="text-white" />
        </button>
      )}

      {gameName && (
        <div>
          <span className="text-white">Jogo Favorito:</span>
          <p className="font-bold text-white truncate" title={gameName}>{gameName}</p>
        </div>
      )}

      {!gameName && (
        <div className="flex flex-col items-center justify-center gap-2 text-white/80 py-4">
          <FiPlusCircle size={28} className="text-white/70" />
          <p className="font-bold">Adicionar jogo</p>
          <span className="text-sm">Clique no ícone de lápis para adicionar</span>
        </div>
      )}

    </div>
  )
}