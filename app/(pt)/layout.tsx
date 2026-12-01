import "../globals.css"
import { RootDocument } from "@/components/site/root-document"
import { siteViewport } from "@/lib/seo"

export const viewport = siteViewport

export default function PtLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument lang="pt">{children}</RootDocument>
}
