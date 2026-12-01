"use client"

import { useEffect, useId, useMemo, useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { ArrowDown, ArrowUp, Eye, Plus, RotateCcw, Trash2, Undo2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { discardDraft, publishSection, restoreDefault, restoreVersion, saveDraft } from "@/app/actions/content"
import { cn } from "@/lib/utils"

type Value = unknown
type Obj = Record<string, Value>

export type MediaOption = { id: number; url: string; alt: string; filename: string }
export type VersionItem = { id: number; authorEmail: string | null; createdAt: string }

const LANG_LABELS: Record<string, string> = { pt: "Português", en: "English", es: "Español" }

const FIELD_LABELS: Record<string, string> = {
  kicker: "Chamada superior",
  title: "Título",
  subtitle: "Subtítulo",
  description: "Descrição",
  items: "Itens",
  name: "Nome",
  tag: "Etiqueta",
  category: "Categoria",
  problem: "Problema",
  strategy: "Estratégia",
  solution: "Solução",
  delivery: "Entrega",
  tech: "Tecnologias",
  image: "Imagem",
  imageAlt: "Texto alternativo da imagem",
  link: "Link do projeto",
  note: "Observação",
  cases: "Cases",
  labels: "Rótulos",
  all: "Rótulo do filtro “todos”",
  q: "Pergunta",
  a: "Resposta",
  question: "Pergunta",
  answer: "Resposta",
  steps: "Etapas",
  primary: "Botão principal",
  secondary: "Botão secundário",
  nav: "Menu",
  navCta: "Botão do menu",
  waMessage: "Mensagem padrão do WhatsApp",
  companyName: "Nome da empresa",
  location: "Localização",
  email: "E-mail",
  whatsappDigits: "WhatsApp (somente dígitos, com DDI)",
  whatsappDisplay: "WhatsApp (formato exibido)",
  instagram: "Instagram (URL)",
  linkedin: "LinkedIn (URL)",
  seoTitle: "Título para buscadores (SEO)",
  seoDescription: "Descrição para buscadores (SEO)",
  id: "Identificador interno",
}

const CATEGORY_OPTIONS = ["institucional", "landing", "comercial", "web"]
const LONG_KEY = /message|description|subtitle|text|problem|strategy|solution|delivery|answer|^a$|bio|body|consent|paragraph|note|seo/i

function humanize(key: string) {
  if (FIELD_LABELS[key]) return FIELD_LABELS[key]
  if (/^\d+$/.test(key)) return `Item ${Number(key) + 1}`
  return key.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/^./, (c) => c.toUpperCase())
}

function emptyLike(shape: Value): Value {
  if (typeof shape === "string") return ""
  if (Array.isArray(shape)) return []
  if (shape && typeof shape === "object") {
    return Object.fromEntries(Object.entries(shape as Obj).map(([k, v]) => [k, emptyLike(v)]))
  }
  return ""
}

function isObj(v: Value): v is Obj {
  return !!v && typeof v === "object" && !Array.isArray(v)
}

export function ContentEditor({
  sectionKey,
  label,
  description,
  localized,
  initialValue,
  shape,
  versions,
  media,
  status,
}: {
  sectionKey: string
  label: string
  description: string
  localized: boolean
  initialValue: Value
  shape: Value
  versions: VersionItem[]
  media: MediaOption[]
  status: "padrao" | "publicado" | "rascunho"
}) {
  const router = useRouter()
  const [value, setValue] = useState<Value>(initialValue)
  const [lang, setLang] = useState("pt")
  const [message, setMessage] = useState<{ tone: "ok" | "error"; text: string } | null>(null)
  const [pending, startTransition] = useTransition()

  const initialJson = useMemo(() => JSON.stringify(initialValue), [initialValue])
  const dirty = JSON.stringify(value) !== initialJson

  useEffect(() => {
    if (!dirty) return
    const handler = (e: BeforeUnloadEvent) => e.preventDefault()
    window.addEventListener("beforeunload", handler)
    return () => window.removeEventListener("beforeunload", handler)
  }, [dirty])

  function run(action: () => Promise<{ ok: boolean; error?: string } | { ok: true }>, success: string) {
    setMessage(null)
    startTransition(async () => {
      const result = (await action()) as { ok: boolean; error?: string }
      if (result.ok) {
        setMessage({ tone: "ok", text: success })
        router.refresh()
      } else {
        setMessage({ tone: "error", text: result.error ?? "Não foi possível concluir a ação." })
      }
    })
  }

  function preview() {
    startTransition(async () => {
      if (dirty) {
        const result = await saveDraft(sectionKey, value)
        if (!result.ok) {
          setMessage({ tone: "error", text: result.error })
          return
        }
        router.refresh()
      }
      window.open("/admin/preview", "_blank", "noopener")
    })
  }

  const currentShape = localized ? (shape as Obj)[lang] : shape
  const currentValue = localized ? ((value as Obj)[lang] ?? emptyLike(currentShape)) : value
  const updateCurrent = (next: Value) => setValue(localized ? { ...(value as Obj), [lang]: next } : next)

  const statusText =
    status === "publicado" ? "Publicado" : status === "rascunho" ? "Rascunho não publicado" : "Conteúdo original"

  return (
    <div className="flex flex-col gap-6">
      <div className="sticky top-0 z-20 -mx-4 flex flex-col gap-3 border-b border-border bg-background/95 px-4 py-3 backdrop-blur sm:-mx-8 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 flex-col">
            <h1 className="truncate font-display text-xl font-semibold tracking-tight sm:text-2xl">{label}</h1>
            <p className="text-xs text-muted-foreground">
              {statusText}
              {dirty ? " · alterações não salvas" : ""}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="outline" size="sm" disabled={pending} onClick={preview}>
              <Eye aria-hidden="true" />
              Pré-visualizar
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={pending || !dirty}
              onClick={() => run(() => saveDraft(sectionKey, value), "Rascunho salvo.")}
            >
              Salvar rascunho
            </Button>
            <Button
              size="sm"
              disabled={pending || (!dirty && status === "publicado")}
              onClick={() => {
                if (!window.confirm("Publicar esta seção no site agora?")) return
                run(() => publishSection(sectionKey, value), "Publicado no site.")
              }}
            >
              {pending ? "Aguarde..." : "Publicar"}
            </Button>
          </div>
        </div>
        <p role="status" aria-live="polite" className={cn("text-sm", message?.tone === "error" ? "text-destructive" : "text-primary", !message && "sr-only")}>
          {message?.text ?? ""}
        </p>
      </div>

      <p className="text-pretty text-sm text-muted-foreground">{description}</p>

      {localized ? (
        <div role="tablist" aria-label="Idioma" className="flex gap-1 rounded-lg border border-border bg-card p-1 self-start">
          {Object.keys(LANG_LABELS).map((l) => (
            <button
              key={l}
              type="button"
              role="tab"
              aria-selected={lang === l}
              onClick={() => setLang(l)}
              className={cn(
                "rounded-md px-3 py-1.5 text-sm transition-colors",
                lang === l ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {LANG_LABELS[l]}
            </button>
          ))}
        </div>
      ) : null}

      <div className="flex flex-col gap-5 rounded-xl border border-border bg-card p-5 sm:p-6">
        <ObjectFields key={lang} shape={currentShape} value={currentValue} onChange={updateCurrent} media={media} />
      </div>

      <div className="flex flex-wrap gap-2">
        <Button
          variant="ghost"
          size="sm"
          disabled={pending || status !== "rascunho"}
          onClick={() => {
            if (!window.confirm("Descartar o rascunho e voltar para a versão publicada?")) return
            run(() => discardDraft(sectionKey), "Rascunho descartado.")
          }}
        >
          <Undo2 aria-hidden="true" />
          Descartar rascunho
        </Button>
        <Button
          variant="ghost"
          size="sm"
          disabled={pending}
          onClick={() => {
            if (!window.confirm("Carregar o conteúdo original no rascunho? O site só muda após publicar.")) return
            run(() => restoreDefault(sectionKey), "Conteúdo original carregado no rascunho.")
          }}
        >
          <RotateCcw aria-hidden="true" />
          Restaurar conteúdo original
        </Button>
      </div>

      <section aria-labelledby="versions-title" className="flex flex-col gap-3">
        <h2 id="versions-title" className="font-display text-lg font-semibold">
          Histórico de publicações
        </h2>
        {versions.length === 0 ? (
          <p className="text-sm text-muted-foreground">Nenhuma publicação registrada para esta seção.</p>
        ) : (
          <ul className="divide-y divide-border rounded-xl border border-border bg-card">
            {versions.map((v, i) => (
              <li key={v.id} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
                <div className="flex flex-col">
                  <span className="text-sm">
                    Versão #{v.id}
                    {i === 0 ? <span className="ml-2 text-xs text-primary">atual</span> : null}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {new Date(v.createdAt).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" })} · {v.authorEmail ?? "—"}
                  </span>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={pending}
                  onClick={() => {
                    if (!window.confirm(`Carregar a versão #${v.id} no rascunho?`)) return
                    run(() => restoreVersion(v.id), `Versão #${v.id} carregada no rascunho.`)
                  }}
                >
                  Restaurar
                </Button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}

function ObjectFields({
  shape,
  value,
  onChange,
  media,
}: {
  shape: Value
  value: Value
  onChange: (v: Value) => void
  media: MediaOption[]
}) {
  if (!isObj(shape)) return null
  const current = isObj(value) ? value : {}
  return (
    <>
      {Object.keys(shape).map((k) => (
        <Field
          key={k}
          name={k}
          shape={shape[k]}
          value={current[k] ?? emptyLike(shape[k])}
          onChange={(v) => onChange({ ...current, [k]: v })}
          media={media}
        />
      ))}
    </>
  )
}

function Field({
  name,
  shape,
  value,
  onChange,
  media,
}: {
  name: string
  shape: Value
  value: Value
  onChange: (v: Value) => void
  media: MediaOption[]
}) {
  const label = humanize(name)

  if (typeof shape === "string") {
    if (name === "image") return <ImageField label={label} value={String(value ?? "")} onChange={onChange} media={media} />
    if (name === "category" && CATEGORY_OPTIONS.includes(shape)) {
      return <SelectField label={label} value={String(value ?? "")} options={CATEGORY_OPTIONS} onChange={onChange} />
    }
    const long = LONG_KEY.test(name) || shape.length > 90
    return <TextField label={label} value={String(value ?? "")} long={long} onChange={onChange} />
  }

  if (Array.isArray(shape)) {
    const list = Array.isArray(value) ? value : []
    const itemShape = shape[0]
    if (itemShape === undefined || typeof itemShape === "string") {
      return <StringList label={label} value={list as string[]} onChange={onChange} />
    }
    return <ObjectList label={label} itemShape={itemShape} value={list} onChange={onChange} media={media} />
  }

  if (isObj(shape)) {
    return (
      <fieldset className="flex flex-col gap-4 rounded-lg border border-border p-4">
        <legend className="px-1 text-sm font-medium">{label}</legend>
        <ObjectFields shape={shape} value={value} onChange={onChange} media={media} />
      </fieldset>
    )
  }
  return null
}

function TextField({ label, value, long, onChange }: { label: string; value: string; long: boolean; onChange: (v: string) => void }) {
  const id = useId()
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      {long ? (
        <Textarea id={id} value={value} rows={3} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <Input id={id} value={value} onChange={(e) => onChange(e.target.value)} />
      )}
    </div>
  )
}

function SelectField({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange: (v: string) => void }) {
  const id = useId()
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-9 rounded-md border border-input bg-background px-3 text-sm"
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  )
}

function ImageField({ label, value, onChange, media }: { label: string; value: string; onChange: (v: string) => void; media: MediaOption[] }) {
  const id = useId()
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id}>{label}</Label>
      <div className="flex flex-wrap items-start gap-3">
        {value ? (
          // eslint-disable-next-line @next/next/no-img-element -- admin preview of media library item
          <img src={value} alt="" className="h-20 w-32 rounded-md border border-border object-cover" />
        ) : (
          <div className="flex h-20 w-32 items-center justify-center rounded-md border border-dashed border-border text-xs text-muted-foreground">
            Sem imagem
          </div>
        )}
        <div className="flex min-w-48 flex-1 flex-col gap-2">
          <select
            id={id}
            value={media.some((m) => m.url === value) ? value : ""}
            onChange={(e) => onChange(e.target.value)}
            className="h-9 rounded-md border border-input bg-background px-3 text-sm"
          >
            <option value="">{media.length ? "Escolher da biblioteca de mídia" : "Biblioteca vazia — envie em Mídia"}</option>
            {media.map((m) => (
              <option key={m.id} value={m.url}>
                {m.alt || m.filename}
              </option>
            ))}
          </select>
          <Input aria-label={`${label} (URL)`} placeholder="ou cole uma URL" value={value} onChange={(e) => onChange(e.target.value)} />
        </div>
      </div>
    </div>
  )
}

function StringList({ label, value, onChange }: { label: string; value: string[]; onChange: (v: string[]) => void }) {
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-1.5 text-sm font-medium">{label}</legend>
      {value.map((item, i) => (
        <div key={i} className="flex gap-2">
          <Input
            aria-label={`${label} ${i + 1}`}
            value={item}
            onChange={(e) => onChange(value.map((v, j) => (j === i ? e.target.value : v)))}
          />
          <Button variant="ghost" size="icon" aria-label={`Remover ${label} ${i + 1}`} onClick={() => onChange(value.filter((_, j) => j !== i))}>
            <Trash2 aria-hidden="true" />
          </Button>
        </div>
      ))}
      <Button variant="outline" size="sm" className="self-start" onClick={() => onChange([...value, ""])}>
        <Plus aria-hidden="true" />
        Adicionar
      </Button>
    </fieldset>
  )
}

function itemTitle(item: Value, index: number) {
  if (isObj(item)) {
    for (const k of ["name", "title", "q", "question", "label"]) {
      const v = item[k]
      if (typeof v === "string" && v.trim()) return v
    }
  }
  return `Item ${index + 1}`
}

function ObjectList({
  label,
  itemShape,
  value,
  onChange,
  media,
}: {
  label: string
  itemShape: Value
  value: Value[]
  onChange: (v: Value[]) => void
  media: MediaOption[]
}) {
  function move(i: number, dir: -1 | 1) {
    const j = i + dir
    if (j < 0 || j >= value.length) return
    const next = [...value]
    ;[next[i], next[j]] = [next[j], next[i]]
    onChange(next)
  }

  function add() {
    const fresh = emptyLike(itemShape) as Obj
    if (isObj(itemShape) && "id" in itemShape) fresh.id = `item-${Date.now().toString(36)}`
    if (isObj(itemShape) && typeof itemShape.category === "string") fresh.category = itemShape.category
    onChange([...value, fresh])
  }

  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="mb-1.5 text-sm font-medium">
        {label} <span className="font-normal text-muted-foreground">({value.length})</span>
      </legend>
      {value.map((item, i) => (
        <details key={i} className="group rounded-lg border border-border bg-background">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-4 py-3">
            <span className="truncate text-sm font-medium">{itemTitle(item, i)}</span>
            <span className="flex shrink-0 items-center gap-1">
              <Button variant="ghost" size="icon" aria-label="Mover para cima" disabled={i === 0} onClick={(e) => (e.preventDefault(), move(i, -1))}>
                <ArrowUp aria-hidden="true" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Mover para baixo"
                disabled={i === value.length - 1}
                onClick={(e) => (e.preventDefault(), move(i, 1))}
              >
                <ArrowDown aria-hidden="true" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                aria-label={`Remover ${itemTitle(item, i)}`}
                className="hover:text-destructive"
                onClick={(e) => {
                  e.preventDefault()
                  if (window.confirm(`Remover "${itemTitle(item, i)}"?`)) onChange(value.filter((_, j) => j !== i))
                }}
              >
                <Trash2 aria-hidden="true" />
              </Button>
            </span>
          </summary>
          <div className="flex flex-col gap-4 border-t border-border p-4">
            {isObj(itemShape) ? (
              <ObjectFields
                shape={itemShape}
                value={item}
                onChange={(v) => onChange(value.map((x, j) => (j === i ? v : x)))}
                media={media}
              />
            ) : null}
          </div>
        </details>
      ))}
      <Button variant="outline" size="sm" className="self-start" onClick={add}>
        <Plus aria-hidden="true" />
        Adicionar item
      </Button>
    </fieldset>
  )
}
