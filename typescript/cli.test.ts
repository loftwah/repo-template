import assert from "node:assert/strict"
import { spawnSync } from "node:child_process"
import { mkdtempSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import test from "node:test"
import { fileURLToPath } from "node:url"

const entry = fileURLToPath(new URL("./cli.ts", import.meta.url))

test("verify only the requested file and reject ambiguous arguments", t => {
  const dir = mkdtempSync(join(tmpdir(), "release-check-"))
  t.after(() => rmSync(dir, { recursive: true, force: true }))
  const commit = "1".repeat(40)
  const file = join(dir, "build receipt.json")
  writeFileSync(file, JSON.stringify({ app: "sample", commit }))
  const run = (...args: string[]) =>
    spawnSync(process.execPath, [entry, ...args], { encoding: "utf8", timeout: 10_000 })

  const match = run("sample", commit, file)
  assert.equal(match.status, 0)
  assert.match(match.stdout, /sample matches/)
  assert.equal(run("other", commit, file).status, 1)
  assert.equal(run("sample", commit).status, 2)
  const extra = run("sample", commit, file, "second.json")
  assert.equal(extra.status, 2)
  assert.match(extra.stderr, /Usage:/)
  assert.equal(extra.stdout, "")
})
