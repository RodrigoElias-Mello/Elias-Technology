"use client"

import { useTransition } from "react"
import { useRouter } from "next/navigation"
import { Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { deleteLead } from "@/app/actions/admin"

export function DeleteLeadButton({ id, name, redirectTo }: { id: number; name: string; redirectTo?: string }) {
  const router = useRouter()
  const [pending, startTransition] = useTransition()
  return (
    <Button
      variant="ghost"
      size="sm"
      disabled={pending}
      aria-label={`Excluir lead de ${name}`}
      className="text-muted-foreground hover:text-destructive"
      onClick={() => {
        if (!window.confirm(`Excluir o lead de ${name}? Esta ação não pode ser desfeita.`)) return
        startTransition(async () => {
          await deleteLead(id)
          if (redirectTo) router.push(redirectTo)
        })
      }}
    >
      <Trash2 aria-hidden="true" />
      {pending ? "Excluindo..." : "Excluir"}
    </Button>
  )
}
