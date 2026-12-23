import assert from "node:assert/strict"
import test from "node:test"
import { Effect, Layer } from "effect"
import { Source, Unavailable, verify } from "./verify.ts"

const release = { app: "sample", commit: "1".repeat(40) }
const run = (value: unknown) => Effect.runSync(verify(release).pipe(
  Effect.provide(Layer.succeed(Source, {
    read: value === undefined ? Effect.fail(new Unavailable()) : Effect.succeed(value)
  })),
  Effect.match({ onSuccess: x => x, onFailure: e => e._tag })
))

test("read back the exact application and revision", () => {
  assert.deepEqual(run({ ...release, extra: true }), release)
  assert.equal(run({ ...release, app: "other" }), "Mismatch")
  assert.equal(run({ ...release, commit: "2".repeat(40) }), "Mismatch")
})
test("distinguish missing evidence from a malformed release", () => {
  assert.equal(run(undefined), "Unavailable")
  assert.equal(run({ ...release, commit: "abc" }), "SchemaError")
})
