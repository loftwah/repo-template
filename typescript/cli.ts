import { readFile } from "node:fs/promises"
import { Effect, Layer } from "effect"
import { Source, Unavailable, verify } from "./verify.ts"

const [, , app, commit, file] = process.argv
if (process.argv.length !== 5 || !file) {
  console.error("Usage: npm run verify -- APP FULL_COMMIT BUILD_JSON_PATH")
  process.exitCode = 2
} else {
  const disk = Layer.succeed(Source, {
    read: Effect.tryPromise({
      try: async signal => JSON.parse(await readFile(file, { encoding: "utf8", signal })) as unknown,
      catch: () => new Unavailable()
    })
  })
  const result = await Effect.runPromise(verify({ app, commit }).pipe(
    Effect.provide(disk),
    Effect.match({
      onSuccess: release => ({ code: 0, message: release.app + " matches " + release.commit }),
      onFailure: error => ({ code: 1, message: {
        Unavailable: "Cannot read the build file as JSON.",
        SchemaError: "Use an app name and a full lowercase commit in both inputs.",
        Mismatch: "The app or commit differs from the expected release."
      }[error._tag] })
    })
  ))
  console.log(result.message)
  process.exitCode = result.code
}
