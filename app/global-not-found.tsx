import "./globals.css"
import type { Metadata } from "next"
import { fontVariables } from "@/lib/fonts"
import { NotFoundContent } from "@/components/site/status-page"

export const metadata: Metadata = {
  title: "404 · Elias Technology",
  robots: { index: false },
}

export default function GlobalNotFound() {
  return (
    <html lang="pt-BR" className={`bg-background ${fontVariables}`}>
      <body className="font-sans antialiased">
        <NotFoundContent />
      </body>
    </html>
  )
}
