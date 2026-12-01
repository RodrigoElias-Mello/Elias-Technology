import type { Metadata } from "next"
import { redirect } from "next/navigation"
import { getAdminSession } from "@/lib/require-admin"
import { AdminNav } from "@/components/admin/admin-nav"
import { SignOutButton } from "@/components/admin/sign-out-button"

export const metadata: Metadata = {
  title: { default: "Painel", template: "%s | Painel Elias Technology" },
  robots: { index: false, follow: false },
}

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await getAdminSession()
  if (!session) redirect("/admin/login")

  return (
    <div className="flex min-h-svh flex-col bg-muted/30 lg:flex-row">
      <aside className="flex shrink-0 flex-col border-b border-border bg-background lg:sticky lg:top-0 lg:h-svh lg:w-64 lg:border-b-0 lg:border-r">
        <div className="flex items-center justify-between gap-3 px-5 py-4 lg:flex-col lg:items-start lg:py-6">
          <div className="flex flex-col gap-0.5">
            <span className="font-display text-base font-semibold tracking-tight">Elias Technology</span>
            <span className="text-xs text-muted-foreground">Painel administrativo</span>
          </div>
          <div className="lg:hidden">
            <SignOutButton />
          </div>
        </div>
        <AdminNav />
        <div className="mt-auto hidden flex-col gap-3 border-t border-border px-5 py-4 lg:flex">
          <p className="truncate text-xs text-muted-foreground" title={session.user.email}>
            {session.user.email}
          </p>
          <SignOutButton />
        </div>
      </aside>
      <main className="min-w-0 flex-1 px-4 py-6 sm:px-8 lg:py-10">
        <div className="mx-auto flex max-w-5xl flex-col gap-8">{children}</div>
      </main>
    </div>
  )
}
