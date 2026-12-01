"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { authClient } from "@/lib/auth-client"

const inputClass =
  "w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm outline-none transition-colors focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"

export function AuthForm() {
  const router = useRouter()
  const [mode, setMode] = useState<"sign-in" | "sign-up">("sign-in")
  const [error, setError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setPending(true)
    const data = new FormData(event.currentTarget)
    const email = String(data.get("email") ?? "")
    const password = String(data.get("password") ?? "")

    const result =
      mode === "sign-in"
        ? await authClient.signIn.email({ email, password })
        : await authClient.signUp.email({ email, password, name: String(data.get("name") ?? "Admin") })

    setPending(false)
    if (result.error) {
      setError(
        mode === "sign-in"
          ? "E-mail ou senha inválidos."
          : "Não foi possível criar a conta. Verifique se o e-mail é autorizado e se a senha tem 8+ caracteres.",
      )
      return
    }
    router.push("/admin")
    router.refresh()
  }

  const isSignUp = mode === "sign-up"

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
      {isSignUp && (
        <div className="flex flex-col gap-1.5">
          <label htmlFor="a-name" className="text-sm font-medium">
            Nome
          </label>
          <input id="a-name" name="name" required autoComplete="name" className={inputClass} />
        </div>
      )}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="a-email" className="text-sm font-medium">
          E-mail
        </label>
        <input id="a-email" name="email" type="email" required autoComplete="email" className={inputClass} />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="a-password" className="text-sm font-medium">
          Senha
        </label>
        <input
          id="a-password"
          name="password"
          type="password"
          required
          minLength={8}
          autoComplete={isSignUp ? "new-password" : "current-password"}
          className={inputClass}
        />
      </div>

      {error && (
        <p role="alert" className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {error}
        </p>
      )}

      <Button type="submit" disabled={pending} className="mt-1 w-full">
        {pending ? "Aguarde..." : isSignUp ? "Criar conta de admin" : "Entrar"}
      </Button>

      <button
        type="button"
        onClick={() => {
          setMode(isSignUp ? "sign-in" : "sign-up")
          setError(null)
        }}
        className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
      >
        {isSignUp ? "Já tenho conta — entrar" : "Primeiro acesso? Criar conta"}
      </button>
    </form>
  )
}
