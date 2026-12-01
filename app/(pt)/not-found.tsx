import { NotFoundContent } from "@/components/site/status-page"

export const metadata = { title: "404 · Elias Technology", robots: { index: false } }

export default function NotFound() {
  return <NotFoundContent />
}
