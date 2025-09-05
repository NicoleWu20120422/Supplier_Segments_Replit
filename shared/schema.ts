import { sql } from "drizzle-orm";
import { pgTable, text, varchar, decimal, integer, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const suppliers = pgTable("suppliers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  category: text("category").notNull(),
  segmentType: text("segment_type").notNull().$type<"trusted_suppliers" | "switch_candidates" | "commodity_partnerships" | "innovative_partnerships" | "proprietary_information" | "supplier_integration">(),
  annualSpend: decimal("annual_spend", { precision: 12, scale: 2 }).notNull(),
  riskScore: decimal("risk_score", { precision: 3, scale: 1 }).notNull(),
  performanceScore: decimal("performance_score", { precision: 5, scale: 2 }).notNull(),
  innovationPotential: integer("innovation_potential").notNull(),
  supplierComplexity: text("supplier_complexity").notNull().$type<"low" | "medium" | "high">(),
  marketAvailability: text("market_availability").notNull().$type<"many_alternatives" | "limited_alternatives" | "few_alternatives" | "monopolistic">(),
  businessCriticality: text("business_criticality").notNull().$type<"routine" | "important" | "critical" | "strategic">(),
  relationshipType: text("relationship_type").notNull().$type<"transactional" | "collaborative" | "partnership" | "integration">(),
  contactInfo: jsonb("contact_info").$type<{
    email?: string;
    phone?: string;
    address?: string;
  }>(),
  tags: text("tags").array().default([]),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const alerts = pgTable("alerts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  supplierId: varchar("supplier_id").references(() => suppliers.id),
  type: text("type").notNull().$type<"risk" | "performance" | "contract" | "compliance">(),
  severity: text("severity").notNull().$type<"low" | "medium" | "high" | "critical">(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  isRead: integer("is_read").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertSupplierSchema = createInsertSchema(suppliers).omit({
  id: true,
  segmentType: true, // Auto-calculated by scoring algorithm
  createdAt: true,
  updatedAt: true,
});

export const insertAlertSchema = createInsertSchema(alerts).omit({
  id: true,
  createdAt: true,
});

export type InsertSupplier = z.infer<typeof insertSupplierSchema>;
export type Supplier = typeof suppliers.$inferSelect;
export type InsertAlert = z.infer<typeof insertAlertSchema>;
export type Alert = typeof alerts.$inferSelect;

export const supplierUpdateSchema = insertSupplierSchema.partial();
export type UpdateSupplier = z.infer<typeof supplierUpdateSchema>;
