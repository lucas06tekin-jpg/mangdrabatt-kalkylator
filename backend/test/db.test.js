import { test } from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";

import { taBortForaldrade } from "../src/db.js";

test("taBortForaldrade: tar bort poster som inte längre finns i seed-listan och behåller resten", () => {
  const db = new DatabaseSync(":memory:");
  db.exec("CREATE TABLE referensdomar (id TEXT PRIMARY KEY); INSERT INTO referensdomar VALUES ('a'), ('b'), ('c')");

  assert.deepEqual(taBortForaldrade("referensdomar", ["a", "c", "ny"], db), ["b"]);
  assert.deepEqual(db.prepare("SELECT id FROM referensdomar ORDER BY id").all().map((r) => r.id), ["a", "c"]);
  assert.deepEqual(taBortForaldrade("referensdomar", ["a", "c"], db), []);
});
