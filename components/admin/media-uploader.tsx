"use client"

import { useRef, useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { Upload } from "lucide-react"
import { uploadMedia } from "@/app/actions/media"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

export function MediaUploader() {
  const router = useRouter()
  const formRef = useRef<HTMLFormElement>(null)
  const [message, setMessage] = useState<{ tone: "ok" | "error"; text: string } | null>(null)
  const [pending, startTransition] = useTransition()

  return (
    <form
      ref={formRef}
      className="flex flex-col gap-4 rounded-xl border border-border bg-card p-5 sm:flex-row sm:items-end"
      onSubmit={(e) => {
        e.preventDefault()
        const data = new FormData(e.currentTarget)
        setMessage(null)
        startTransition(async () => {
          const result = await uploadMedia(data)
          if (result.ok) {
            formRef.current?.reset()
            setMessage({ tone: "ok", text: "Imagem enviada." })
            router.refresh()
          } else {
            setMessage({ tone: "error", text: result.error })
          }
        })
      }}
    >
      <div className="flex flex-1 flex-col gap-1.5">
        <Label htmlFor="media-file">Imagem (até 5 MB)</Label>
        <Input id="media-file" name="file" type="file" accept="image/jpeg,image/png,image/webp,image/avif,image/gif" required />
      </div>
      <div className="flex flex-1 flex-col gap-1.5">
        <Label htmlFor="media-alt">Descrição da imagem (acessibilidade)</Label>
        <Input id="media-alt" name="alt" maxLength={200} placeholder="Ex.: Página inicial do site da Sicon" />
      </div>
      <div className="flex flex-col gap-1">
        <Button type="submit" disabled={pending}>
          <Upload aria-hidden="true" />
          {pending ? "Enviando..." : "Enviar"}
        </Button>
      </div>
      <p
        role="status"
        aria-live="polite"
        className={cn("text-sm sm:basis-full", message?.tone === "error" ? "text-destructive" : "text-primary", !message && "sr-only")}
      >
        {message?.text ?? ""}
      </p>
    </form>
  )
}
