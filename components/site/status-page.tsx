import Link from "next/link"
import { buttonVariants, container } from "@/components/site/primitives"

type StatusPageProps = {
  code: string
  title: string
  description: string
  action?: React.ReactNode
}

export function StatusPage({ code, title, description, action }: StatusPageProps) {
  return (
    <main className="flex min-h-svh items-center bg-ink text-ink-foreground">
      <div className={`${container} flex flex-col gap-8 py-24`}>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">{code}</p>
        <h1 className="max-w-3xl text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
          {title}
        </h1>
        <p className="max-w-xl text-pretty leading-relaxed text-ink-muted">{description}</p>
        <div className="flex flex-wrap gap-3">
          {action}
          <Link href="/" className={buttonVariants.accent}>
            Início
          </Link>
          <Link href="/en" className={buttonVariants.inkOutline}>
            Home (EN)
          </Link>
          <Link href="/es" className={buttonVariants.inkOutline}>
            Inicio (ES)
          </Link>
        </div>
      </div>
    </main>
  )
}

export function NotFoundContent() {
  return (
    <StatusPage
      code="404"
      title="Página não encontrada · Page not found · Página no encontrada"
      description="O endereço acessado não existe ou foi movido. The page you are looking for does not exist. La página que buscas no existe."
    />
  )
}
