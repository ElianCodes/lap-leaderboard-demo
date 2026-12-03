import { laps } from "@schema";
import { defineHandler } from "void";
import { db } from "void/db";

export const GET = defineHandler(async () => {
  return await db.select().from(laps).orderBy(laps.timeMs);
});
