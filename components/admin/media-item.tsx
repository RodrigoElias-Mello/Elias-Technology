"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { Copy, Trash2 } from "lucide-react"
import { deleteMedia, updateMediaAlt } from "@/app/actions/media"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

type Item = { id: number; url: string; alt: string; filename: string; size: number; createdAt: string }

export function MediaItem({ item }: { item: Item }) {
  const router = useRouter()
  const [alt, setAlt] = useState(item.alt)
  const [copied, setCopied] = useState(false)
  const [pending, startTransition] = useTransition()

  return (
    <li className="flex flex-col overflow-hidden rounded-xl border border-border bg-card">
      {/* eslint-disable-next-line @next/next/no-img-element -- served by the media route */}
      <img src={item.url} alt={item.alt || item.filename} loading="lazy" className="aspect-video w-full bg-muted object-cover" />
      <div className="flex flex-col gap-3 p-4">
        <div className="flex flex-col">
          <span className="truncate text-sm font-medium" title={item.filename}>
            {item.filename}
          </span>
          <span className="text-xs text-muted-foreground">
            {(item.size / 1024).toFixed(0)} KB · {new Date(item.createdAt).toLocaleDateString("pt-BR")}
          </span>
        </div>
        <form
          className="flex gap-2"
          onSubmit={(e) => {
            e.preventDefault()
            startTransition(async () => {
              await updateMediaAlt(item.id, alt)
              router.refresh()
            })
          }}
        >
          <Input aria-label={`Descrição de ${item.filename}`} value={alt} maxLength={200} placeholder="Descrição" onChange={(e) => setAlt(e.target.value)} />
          <Button type="submit" variant="outline" size="sm" disabled={pending || alt === item.alt}>
            Salvar
          </Button>
        </form>
        <div className="flex justify-between gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={async () => {
              await navigator.clipboard.writeText(new URL(item.url, location.origin).toString())
              setCopied(true)
              setTimeout(() => setCopied(false), 1500)
            }}
          >
            <Copy aria-hidden="true" />
            {copied ? "Copiado" : "Copiar URL"}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            disabled={pending}
            className="text-muted-foreground hover:text-destructive"
            onClick={() => {
              if (!window.confirm(`Excluir ${item.filename}? Seções que usam esta imagem ficarão sem ela.`)) return
              startTransition(async () => {
                await deleteMedia(item.id)
                router.refresh()
              })
            }}
          >
            <Trash2 aria-hidden="true" />
            Excluir
          </Button>
        </div>
      </div>
    </li>
  )
}
