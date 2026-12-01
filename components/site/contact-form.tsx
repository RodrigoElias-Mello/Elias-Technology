"use client"

import { useId, useMemo, useState, useTransition } from "react"
import Link from "next/link"
import { ArrowRight, CheckCircle2, Loader2, MessageCircle } from "lucide-react"
import type { Dict, Lang } from "@/lib/i18n"
import { buildWhatsappLink } from "@/lib/cms/settings"
import { submitLead } from "@/app/actions/leads"
import { buttonVariants } from "./primitives"
import { cn } from "@/lib/utils"

type Status = { kind: "idle" } | { kind: "success" } | { kind: "error"; message: string }

type PrivacyCopy = Pick<Dict["privacy"], "consentLabel" | "linkLabel" | "errorConsent" | "errorRate">

const inputClass =
  "w-full rounded-md border border-input bg-background px-3.5 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring/30"
const labelClass = "mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground"

export function ContactForm({
  lang,
  form: f,
  privacy: p,
  privacyHref,
  whatsappDigits,
}: {
  lang: Lang
  form: Dict["contact"]["form"]
  privacy: PrivacyCopy
  privacyHref: string
  whatsappDigits: string
}) {
  const id = useId()
  const [isPending, startTransition] = useTransition()
  const [status, setStatus] = useState<Status>({ kind: "idle" })
  const [honeypot, setHoneypot] = useState("")
  const [consent, setConsent] = useState(false)
  const [values, setValues] = useState({
    name: "",
    company: "",
    whatsapp: "",
    email: "",
    projectType: f.projectTypes[0] ?? "",
    budget: f.budgets[0] ?? "",
    message: "",
  })

  const set =
    (key: keyof typeof values) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setValues((prev) => ({ ...prev, [key]: e.target.value }))

  const composed = useMemo(
    () =>
      [
        values.name && `${f.name}: ${values.name}`,
        values.company && `${f.company}: ${values.company}`,
        values.whatsapp && `${f.whatsapp}: ${values.whatsapp}`,
        values.email && `${f.email}: ${values.email}`,
        `${f.projectType}: ${values.projectType}`,
        `${f.budget}: ${values.budget}`,
        values.message && `\n${values.message}`,
      ]
        .filter(Boolean)
        .join("\n"),
    [values, f],
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!consent) {
      setStatus({ kind: "error", message: p.errorConsent })
      return
    }
    setStatus({ kind: "idle" })
    startTransition(async () => {
      const result = await submitLead({ ...values, locale: lang, website: honeypot, consent })
      if (result.ok) {
        setStatus({ kind: "success" })
        setValues((prev) => ({ ...prev, name: "", company: "", whatsapp: "", email: "", message: "" }))
        setConsent(false)
        return
      }
      const messages = {
        contact: f.errorContact,
        invalid: f.errorInvalid,
        consent: p.errorConsent,
        rate: p.errorRate,
        server: f.errorServer,
      }
      setStatus({ kind: "error", message: messages[result.error] })
    })
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-lg bg-card p-6 text-card-foreground sm:p-8 lg:p-10"
      aria-describedby={status.kind !== "idle" ? `${id}-status` : undefined}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={`${id}-name`} label={f.name}>
          <input
            id={`${id}-name`}
            required
            autoComplete="name"
            maxLength={120}
            value={values.name}
            onChange={set("name")}
            className={inputClass}
          />
        </Field>
        <Field id={`${id}-company`} label={f.company}>
          <input
            id={`${id}-company`}
            autoComplete="organization"
            maxLength={120}
            value={values.company}
            onChange={set("company")}
            className={inputClass}
          />
        </Field>
        <Field id={`${id}-whatsapp`} label={f.whatsapp}>
          <input
            id={`${id}-whatsapp`}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={40}
            value={values.whatsapp}
            onChange={set("whatsapp")}
            className={inputClass}
          />
        </Field>
        <Field id={`${id}-email`} label={f.email}>
          <input
            id={`${id}-email`}
            type="email"
            autoComplete="email"
            maxLength={160}
            value={values.email}
            onChange={set("email")}
            className={inputClass}
          />
        </Field>
        <Field id={`${id}-type`} label={f.projectType}>
          <select id={`${id}-type`} value={values.projectType} onChange={set("projectType")} className={inputClass}>
            {f.projectTypes.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </Field>
        <Field id={`${id}-budget`} label={f.budget}>
          <select id={`${id}-budget`} value={values.budget} onChange={set("budget")} className={inputClass}>
            {f.budgets.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </Field>
        <div className="sm:col-span-2">
          <Field id={`${id}-message`} label={f.message}>
            <textarea
              id={`${id}-message`}
              required
              rows={5}
              maxLength={4000}
              placeholder={f.messagePlaceholder}
              value={values.message}
              onChange={set("message")}
              className={cn(inputClass, "resize-y")}
            />
          </Field>
        </div>
      </div>

      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={`${id}-website`}>Website</label>
        <input
          id={`${id}-website`}
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="mt-6 flex items-start gap-3">
        <input
          id={`${id}-consent`}
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 size-4 shrink-0 accent-primary"
          required
        />
        <label htmlFor={`${id}-consent`} className="text-sm leading-relaxed text-muted-foreground">
          {p.consentLabel}{" "}
          <Link href={privacyHref} className="font-medium text-foreground underline underline-offset-4 hover:text-primary">
            {p.linkLabel}
          </Link>
          .
        </label>
      </div>

      <div className="mt-8 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center">
        <button type="submit" disabled={isPending} className={cn(buttonVariants.primary, "sm:min-w-48")}>
          {isPending ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              {f.sending}
            </>
          ) : (
            <>
              {f.submit}
              <ArrowRight className="size-4" aria-hidden="true" />
            </>
          )}
        </button>
        <span className="text-center font-mono text-xs uppercase tracking-wider text-muted-foreground">{f.or}</span>
        <a
          href={buildWhatsappLink(whatsappDigits, composed)}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonVariants.outline}
        >
          <MessageCircle className="size-4" aria-hidden="true" />
          {f.whatsappButton}
        </a>
      </div>

      <div id={`${id}-status`} role="status" aria-live="polite" className="empty:hidden">
        {status.kind === "success" ? (
          <p className="mt-5 flex items-center gap-2 rounded-md bg-accent px-4 py-3 text-sm text-accent-foreground">
            <CheckCircle2 className="size-4 shrink-0 text-primary" aria-hidden="true" />
            {f.success}
          </p>
        ) : null}
        {status.kind === "error" ? (
          <p className="mt-5 rounded-md border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
            {status.message}
          </p>
        ) : null}
      </div>
    </form>
  )
}

function Field({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      {children}
    </div>
  )
}
