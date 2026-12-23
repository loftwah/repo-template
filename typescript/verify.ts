import { Context, Data, Effect, Schema } from "effect"

const Revision = Schema.String.check(Schema.isPattern(/^[0-9a-f]{40}$/))
const Release = Schema.Struct({ app: Schema.NonEmptyString, commit: Revision })

export class Unavailable extends Data.TaggedError("Unavailable")<{}> {}
export class Mismatch extends Data.TaggedError("Mismatch")<{}> {}
export const Source = Context.Service<{
  read: Effect.Effect<unknown, Unavailable>
}>("release/Source")

export const verify = (expected: unknown) => Effect.gen(function* () {
  const requested = yield* Schema.decodeUnknownEffect(Release)(expected)
  const source = yield* Source
  const actual = yield* Schema.decodeUnknownEffect(Release)(yield* source.read)
  if (requested.app !== actual.app || requested.commit !== actual.commit) {
    return yield* new Mismatch()
  }
  return actual
})
