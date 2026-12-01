"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { addLeadNote } from "@/app/actions/admin"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"

export function LeadNoteForm({ leadId }: { leadId: number }) {
  const router = useRouter()
  const [body, setBody] = useState("")
  const [pending, startTransition] = useTransition()

  return (
    <form
      className="flex flex-col gap-2"
      onSubmit={(e) => {
        e.preventDefault()
        if (!body.trim()) return
        startTransition(async () => {
          await addLeadNote(leadId, body)
          setBody("")
          router.refresh()
        })
      }}
    >
      <label htmlFor="lead-note" className="sr-only">
        Nova anotação
      </label>
      <Textarea
        id="lead-note"
        value={body}
        maxLength={2000}
        rows={3}
        placeholder="Registre uma ligação, reunião ou próximo passo..."
        onChange={(e) => setBody(e.target.value)}
      />
      <Button type="submit" size="sm" className="self-end" disabled={pending || !body.trim()}>
        {pending ? "Salvando..." : "Adicionar anotação"}
      </Button>
    </form>
  )
}
