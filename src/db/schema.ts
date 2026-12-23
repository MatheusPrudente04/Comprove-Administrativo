import {
  pgTable,
  serial,
  text,
  integer,
  boolean,
  timestamp,
} from "drizzle-orm/pg-core";

export const adminAreas = pgTable("admin_areas", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  imagePath: text("image_path").notNull(),
  subtitle: text("subtitle").notNull(),
  sortOrder: integer("sort_order").notNull(),
  isActive: boolean("is_active").default(true).notNull(),
});

export const areaAccessLogs = pgTable("area_access_logs", {
  id: serial("id").primaryKey(),
  areaSlug: text("area_slug").notNull(),
  areaName: text("area_name").notNull(),
  accessedAt: timestamp("accessed_at").defaultNow().notNull(),
});

export type AdminArea = typeof adminAreas.$inferSelect;
export type AreaAccessLog = typeof areaAccessLogs.$inferSelect;
