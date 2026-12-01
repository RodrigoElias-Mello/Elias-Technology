import "../globals.css"
import type { Metadata } from "next"
import { RootDocument } from "@/components/site/root-document"

export const metadata: Metadata = {
  title: { default: "Painel", template: "%s | Elias Technology" },
  robots: { index: false, follow: false },
}

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <RootDocument lang="pt" structuredData={false}>
      {children}
    </RootDocument>
  )
}
