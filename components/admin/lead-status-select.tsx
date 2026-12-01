"use client"

import { useId, useTransition } from "react"
import { useRouter } from "next/navigation"
import { LEAD_STATUSES, type LeadStatus } from "@/lib/db/schema"
import { LEAD_STATUS_LABELS } from "@/lib/lead-status"
import { updateLeadStatus } from "@/app/actions/admin"
import { Label } from "@/components/ui/label"

export function LeadStatusSelect({ id, status }: { id: number; status: LeadStatus }) {
  const selectId = useId()
  const router = useRouter()
  const [pending, startTransition] = useTransition()

  return (
    <>
      <Label htmlFor={selectId}>Status do funil</Label>
      <select
        id={selectId}
        defaultValue={status}
        disabled={pending}
        onChange={(e) => {
          const next = e.target.value as LeadStatus
          startTransition(async () => {
            await updateLeadStatus(id, next)
            router.refresh()
          })
        }}
        className="h-9 rounded-md border border-input bg-background px-3 text-sm disabled:opacity-60"
      >
        {LEAD_STATUSES.map((s) => (
          <option key={s} value={s}>
            {LEAD_STATUS_LABELS[s]}
          </option>
        ))}
      </select>
      <p className="text-xs text-muted-foreground" aria-live="polite">
        {pending ? "Salvando..." : "Cada mudança fica registrada no histórico."}
      </p>
    </>
  )
}
