import { test } from "node:test"
import assert from "node:assert/strict"
import { createServer } from "node:net"
import { once } from "node:events"
import { mkdtemp, readdir, realpath, rmdir, stat, unlink, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"

async function preview(run) {
  const root = await mkdtemp(join(await realpath(tmpdir()), "preview-"))
  const file = join(root, "scratch")
  const listener = createServer()
  try {
    await writeFile(file, "temporary", {flag:"wx"})
    listener.listen(0, "127.0.0.1")
    await once(listener, "listening")
    await run(listener.address().port)
  } finally {
    if (listener.listening) await new Promise(resolve => listener.close(resolve))
    assert.equal(listener.listening, false)
    assert.deepEqual(await readdir(root), ["scratch"], "unexpected output, preserve for review at " + root)
    await unlink(file)
    await rmdir(root)
    await assert.rejects(stat(root), {code:"ENOENT"})
  }
}

test("a failed preview releases its own resources and leaves the other listener up", async () => {
  await preview(async port => {
    await assert.rejects(preview(async other => {
      assert.notEqual(port, other)
      throw Error("fixture")
    }), /fixture/)
    const probe = createServer()
    probe.listen(port, "127.0.0.1")
    try {
      const [error] = await once(probe,"error")
      assert.equal(error.code, "EADDRINUSE")
    } finally {
      probe.close()
    }
  })
})
