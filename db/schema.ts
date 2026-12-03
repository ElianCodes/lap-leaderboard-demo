import { sqliteTable, text, integer } from "void/schema-d1";

export const laps = sqliteTable("laps", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  driver: text("driver").notNull(),
  timeMs: integer("time_ms").notNull(),
});
