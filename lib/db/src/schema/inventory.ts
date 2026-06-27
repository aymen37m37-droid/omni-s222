import { sqliteTable, integer, text, numeric } from "drizzle-orm/sqlite-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const inventoryTable = sqliteTable("inventory", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  nameAr: text("name_ar").notNull(),
  unit: text("unit").notNull(),
  currentStock: numeric("current_stock").notNull().default("0"),
  minStock: numeric("min_stock").notNull().default("0"),
  maxStock: numeric("max_stock"),
  costPerUnit: numeric("cost_per_unit").notNull().default("0"),
  supplier: text("supplier"),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull().default(new Date()),
});

export const insertInventorySchema = createInsertSchema(inventoryTable).omit({ id: true, createdAt: true });
export type InsertInventory = z.infer<typeof insertInventorySchema>;
export type InventoryItem = typeof inventoryTable.$inferSelect;
