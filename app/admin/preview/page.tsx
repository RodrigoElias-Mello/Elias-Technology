import type { Metadata } from "next"
import Link from "next/link"
import { redirect } from "next/navigation"
import { getAdminSession } from "@/lib/require-admin"
import { getDraftContent } from "@/lib/cms/content"
import { SiteHome } from "@/components/site/site-home"

export const metadata: Metadata = {
  title: "Pré-visualização",
  robots: { index: false, follow: false },
}

export default async function PreviewPage() {
  const session = await getAdminSession()
  if (!session) redirect("/admin/login")

  const content = await getDraftContent()

  return (
    <>
      <div role="status" className="sticky top-0 z-[60] flex flex-wrap items-center justify-center gap-x-4 gap-y-1 bg-primary px-4 py-2 text-center text-sm text-primary-foreground">
        <span>Pré-visualização dos rascunhos — visitantes ainda veem a versão publicada.</span>
        <Link href="/admin/conteudo" className="font-medium underline underline-offset-4">
          Voltar ao painel
        </Link>
      </div>
      <SiteHome lang="pt" content={content} track={false} />
    </>
  )
}
