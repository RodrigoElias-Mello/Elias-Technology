"use client"

import { buttonVariants } from "@/components/site/primitives"
import { StatusPage } from "@/components/site/status-page"

export function ErrorContent({ reset }: { reset: () => void }) {
  return (
    <StatusPage
      code="500"
      title="Algo deu errado · Something went wrong · Algo salió mal"
      description="Tente novamente em instantes. Please try again in a moment. Inténtalo de nuevo en unos instantes."
      action={
        <button type="button" onClick={reset} className={buttonVariants.inkOutline}>
          Tentar novamente
        </button>
      }
    />
  )
}
