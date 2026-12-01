"use client"

import { useRouter } from "next/navigation"
import { LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { authClient } from "@/lib/auth-client"

export function SignOutButton() {
  const router = useRouter()
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={async () => {
        await authClient.signOut()
        router.push("/admin/login")
        router.refresh()
      }}
    >
      <LogOut aria-hidden="true" />
      Sair
    </Button>
  )
}
