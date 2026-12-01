import type { Metadata } from "next"
import Link from "next/link"
import { redirect } from "next/navigation"
import { AuthForm } from "@/components/admin/auth-form"
import { getAdminSession } from "@/lib/require-admin"

export const metadata: Metadata = {
  title: "Login do admin",
  robots: { index: false, follow: false },
}

export default async function AdminLoginPage() {
  if (await getAdminSession()) redirect("/admin")

  return (
    <main className="flex min-h-svh items-center justify-center bg-muted/40 px-4 py-12">
      <div className="w-full max-w-sm rounded-xl border border-border bg-card p-6 shadow-sm sm:p-8">
        <div className="mb-6 flex flex-col gap-1">
          <p className="text-xs font-medium uppercase tracking-wider text-primary">Elias Technology</p>
          <h1 className="font-display text-2xl font-semibold tracking-tight">Área de leads</h1>
          <p className="text-sm text-muted-foreground">Acesso restrito ao administrador.</p>
        </div>
        <AuthForm />
        <Link
          href="/"
          className="mt-6 block text-center text-xs text-muted-foreground hover:text-foreground"
        >
          Voltar ao site
        </Link>
      </div>
    </main>
  )
}
