"use client"
import { useState } from "react"
import { FaShareAlt } from "react-icons/fa"

export function ShareButton() {
  const [open, setOpen] = useState(false)

  function getProfileUrl() {
    if (typeof window === 'undefined') return ''
    return window.location.href
  }

  async function copyToClipboard() {
    try {
      await navigator.clipboard.writeText(getProfileUrl())
      setOpen(false)
    } catch (e) {
      // fallback silencioso
    }
  }

  return (
    <>
      <button
        className="px-4 py-3 rounded-lg border border-white/20 bg-transparent hover:bg-white/10 transition-colors"
        title="Compartilhar perfil"
        onClick={() => setOpen(true)}
      >
        <FaShareAlt size={24} className="text-white" />
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
          <div className="relative z-10 w-full max-w-sm rounded-xl bg-gray-900 p-5 text-white shadow-xl">
            <h2 className="text-lg font-semibold mb-3">Compartilhar perfil</h2>
            <div className="space-y-3">
              <button
                onClick={copyToClipboard}
                className="w-full bg-indigo-600 hover:bg-indigo-500 px-4 py-2 rounded-md transition-colors"
              >
                Copiar link
              </button>
              <div className="grid grid-cols-3 gap-3 text-center text-sm">
                <a
                  className="rounded-md border border-white/20 py-2 hover:bg-white/10"
                  href={`https://wa.me/?text=${encodeURIComponent(getProfileUrl())}`}
                  target="_blank"
                >
                  WhatsApp
                </a>
                <a
                  className="rounded-md border border-white/20 py-2 hover:bg-white/10"
                  href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(getProfileUrl())}`}
                  target="_blank"
                >
                  Twitter
                </a>
                <a
                  className="rounded-md border border-white/20 py-2 hover:bg-white/10"
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(getProfileUrl())}`}
                  target="_blank"
                >
                  Facebook
                </a>
              </div>
              <button
                className="w-full px-4 py-2 rounded-md border border-white/20 hover:bg-white/10"
                onClick={() => setOpen(false)}
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}


