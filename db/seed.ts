import { defineSeed } from "void/seed";

export default defineSeed<typeof import("./schema")>(async ({ db, schema }) => {
  await db.insert(schema.laps).values([
    { id: 1, driver: "Alex", timeMs: 92345 },
    { id: 2, driver: "Sam", timeMs: 93120 },
  ]);
});
