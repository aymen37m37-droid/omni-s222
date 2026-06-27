import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";

export const licensesTable = sqliteTable("licenses", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  licenseKey: text("license_key").notNull().unique(),
  customerId: text("customer_id"),
  companyName: text("company_name").notNull(),
  licenseType: text("license_type").notNull(),
  startDate: integer("start_date", { mode: "timestamp" }).notNull(),
  expireDate: integer("expire_date", { mode: "timestamp" }),
  status: text("status").notNull().default("pending"),
  machineId: text("machine_id"),
  branchLimit: integer("branch_limit").notNull().default(1),
  userLimit: integer("user_limit").notNull().default(5),
  posLimit: integer("pos_limit").notNull().default(1),
  notes: text("notes"),
  createdDate: integer("created_date", { mode: "timestamp" }).notNull().default(new Date()),
});

export const licenseActivationsTable = sqliteTable("license_activations", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  licenseId: integer("license_id").notNull(),
  machineId: text("machine_id").notNull(),
  ipAddress: text("ip_address"),
  activationDate: integer("activation_date", { mode: "timestamp" }).notNull().default(new Date()),
  lastSeen: integer("last_seen", { mode: "timestamp" }).notNull().default(new Date()),
});

export const licenseLogsTable = sqliteTable("license_logs", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  licenseId: integer("license_id").notNull(),
  action: text("action").notNull(),
  date: integer("date", { mode: "timestamp" }).notNull().default(new Date()),
  user: text("user"),
  details: text("details"),
});
