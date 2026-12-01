import { bigserial, integer, jsonb, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core"

export const LEAD_STATUSES = ["novo", "em_contato", "proposta", "ganho", "perdido"] as const
export type LeadStatus = (typeof LEAD_STATUSES)[number]

export const leads = pgTable("leads", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  company: text("company"),
  whatsapp: text("whatsapp"),
  email: text("email"),
  projectType: text("project_type").notNull(),
  budget: text("budget").notNull(),
  message: text("message").notNull(),
  locale: text("locale"),
  status: text("status").$type<LeadStatus>().notNull().default("novo"),
  source: text("source").notNull().default("site"),
  consentAt: timestamp("consent_at", { withTimezone: true }),
  ipHash: text("ip_hash"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
})

export const leadNotes = pgTable("lead_notes", {
  id: serial("id").primaryKey(),
  leadId: integer("lead_id")
    .notNull()
    .references(() => leads.id, { onDelete: "cascade" }),
  kind: text("kind").$type<"note" | "status">().notNull().default("note"),
  body: text("body").notNull(),
  authorEmail: text("author_email"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
})

export const contentBlocks = pgTable("content_blocks", {
  key: text("key").primaryKey(),
  draft: jsonb("draft").notNull(),
  published: jsonb("published"),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  publishedAt: timestamp("published_at", { withTimezone: true }),
  updatedBy: text("updated_by"),
})

export const contentVersions = pgTable("content_versions", {
  id: serial("id").primaryKey(),
  blockKey: text("block_key")
    .notNull()
    .references(() => contentBlocks.key, { onDelete: "cascade" }),
  data: jsonb("data").notNull(),
  authorEmail: text("author_email"),
  note: text("note"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
})

export const media = pgTable("media", {
  id: serial("id").primaryKey(),
  url: text("url").notNull(),
  pathname: text("pathname").notNull(),
  filename: text("filename").notNull(),
  contentType: text("content_type").notNull(),
  size: integer("size").notNull(),
  alt: text("alt").notNull().default(""),
  uploadedBy: text("uploaded_by"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
})

export const analyticsEvents = pgTable("analytics_events", {
  id: bigserial("id", { mode: "number" }).primaryKey(),
  type: text("type").notNull(),
  path: text("path"),
  label: text("label"),
  referrer: text("referrer"),
  device: text("device"),
  locale: text("locale"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
})

export const auditLogs = pgTable("audit_logs", {
  id: serial("id").primaryKey(),
  actorEmail: text("actor_email"),
  action: text("action").notNull(),
  entity: text("entity").notNull(),
  entityId: text("entity_id"),
  summary: text("summary"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
})
