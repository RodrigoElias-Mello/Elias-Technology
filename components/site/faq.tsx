import { Plus } from "lucide-react"
import type { Dict } from "@/lib/i18n"
import { container, Kicker } from "./primitives"

export function Faq({ faq }: { faq: Dict["faq"] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  }

  return (
    <section id="faq" aria-labelledby="faq-title" className="border-b border-border py-20 lg:py-28">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className={`${container} grid gap-12 lg:grid-cols-12 lg:gap-10`}>
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Kicker index="07">{faq.kicker}</Kicker>
            <h2 id="faq-title" className="mt-5 text-balance text-3xl font-semibold leading-[1.05] tracking-tight sm:text-4xl lg:text-5xl">
              {faq.title}
            </h2>
            <p className="mt-5 max-w-md text-pretty leading-relaxed text-muted-foreground">{faq.subtitle}</p>
          </div>
        </div>

        <div className="border-b border-border lg:col-span-7">
          {faq.items.map((item) => (
            <details key={item.q} className="group border-t border-border">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-lg font-medium tracking-tight focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
                {item.q}
                <Plus
                  className="size-5 shrink-0 text-primary transition-transform duration-200 group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>
              <p className="max-w-2xl pb-6 pr-10 text-pretty leading-relaxed text-muted-foreground">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
