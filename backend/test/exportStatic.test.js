import { test } from "node:test";
import assert from "node:assert/strict";

import { raderEnligtSeed } from "../src/exportStatic.js";

const seed = [{ id: "a", text: "1" }, { id: "b", text: "2" }];

test("raderEnligtSeed: ger raderna i seed-listans ordning", () => {
  const rader = [{ id: "b", text: "2", tillganglig: 1 }, { id: "a", text: "1", tillganglig: 0 }];
  assert.deepEqual(raderEnligtSeed(rader, seed, ["text"]).map((r) => r.id), ["a", "b"]);
});

test("raderEnligtSeed: en gammal cache stoppas i stället för att skriva över sajtens data", () => {
  assert.throws(() => raderEnligtSeed([{ id: "a", text: "1" }], seed, ["text"]), /npm run build/);
  assert.throws(() => raderEnligtSeed([{ id: "a", text: "1" }, { id: "b", text: "gammal" }], seed, ["text"]), /npm run build/);
  assert.throws(() => raderEnligtSeed([...seed, { id: "borttagen", text: "x" }], seed, ["text"]), /npm run build/);
});
