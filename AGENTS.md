# Agent rules

## GitHub Actions cost boundary

- Do not create, restore, enable, run, or rely on GitHub Actions in this repository. `.github/workflows/` must remain absent.
- CI, verification, release, and deployment must use local tooling or another mechanism whose effective cost is explicitly guaranteed to be A$0/US$0.
- Never trade convenience for metered GitHub-hosted runner usage. If a task appears to require Actions, redesign the path instead.
- This rule may be changed only by an explicit current owner instruction after confirming the replacement cannot incur GitHub Actions charges.


## Ambitious authorised outcomes

Owner direction: apply the [portfolio ambition guidance](https://github.com/loftwah/app-composer/blob/main/docs/ambitious-outcomes.md), with local adoption owned by [#2](https://github.com/loftwah/repo-template/issues/2). This compact local summary is sufficient when the reference is unavailable.

Start from the intended user result and the current owning issue. Use relevant original evidence, saved decisions and actual implementation. Supply ordinary professional work needed to finish that result, choose concrete methods and tools, and bring in other disciplines only where they improve the output. State an ambitious observable target, investigate limitations and retain honest results. The current task boundary remains binding; reading these rules does not activate the whole backlog.

Verify the actual claim with proportionate independent evidence and carry authorised work through the project's normal review, merge, release and affected-flow check. Model self-assessment and issue creation alone do not prove success. Retain the useful decision, source, result and next action so a later agent changes its behaviour.

Current portfolio limits are at most two active implementation units and one **120-second routine first-edit-to-verified-destination budget**. Preserve the clock across retries; record an overrun and the bottleneck, then continue safe resolution. Documentation-only work finishes on main with its relevant check; this template has no production deployment. Do not add broad test programmes, routine owner approval gates or another scheduler.

Preserve each consumer's architecture, tools, identity, domain rules, data and release ownership. Follow its actual permission, spending, privacy and explicit hold boundaries. Keep owner satisfaction distinct from technical delivery; an owner satisfaction incident closes only on the owner's explicit satisfaction with that incident, while authorised repair attempts can continue. Adopt the summary during relevant work with a recorded revision; do not overwrite a consumer's constitution or require a network policy fetch on every run.

## TypeScript

Start maintained TypeScript projects from [typescript](typescript). Use Effect 4 for I/O, configuration, persistence and asynchronous orchestration. Keep synchronous domain, rendering and game rules plain where clearer. Decode external data with Schema, type meaningful failures and use Context.Service with Layers for dependencies. Compose at the application root. Only program and framework edges run effects or bridge promises. Use scopes for acquired resources, pass cancellation through, and bound timeouts and retries according to the operation's safety. Substitute test layers for external systems.

Check the [current guide](https://effect.website/docs/v4/getting-started/installation) and [migration notes](https://github.com/Effect-TS/effect/blob/main/MIGRATION.md) before changing the stack. Keep TypeScript, runtime and Effect packages compatible. Check examples against the installed v4 declarations. Leave experimental modules out of the default.

## Web projects

For changed HTML, CSS or client JavaScript, use [Modern Web Guidance](WEB.md#browser-decisions) for browser behaviour, support and fallbacks. Keep the project's design direction and Impeccable for visual decisions. Skip the web lookup for unchanged UI, services, infrastructure, scripts and domain logic. Use [the Workers route](WEB.md#cloudflare-workers) only when the project targets Cloudflare.

## Resuming work

GitHub issues and pull requests own live work and dependencies. Start from the current default branch, read the owning thread and check related PRs. Canonical code, tests and docs own behaviour. Treat generated plans, old ledgers and reports as evidence. Keep decisions, proof, shared files, blockers and the next step on the owning thread before handing off. We do not use Beads. Follow the [worker and cleanup contract](WORKERS.md) for parallel or interrupted work.

Before committing, [check the effective Git author and committer](WORKERS.md#commit-credit). Carry the project's approved identity into each worker. Never turn a lane name into a GitHub address.

## Working through the backlog

Only the [explicit invocation](docs/AUTONOMOUS_PROMPT.md) activates [all-issues mode](docs/AGENT_POLICY.md). For a scoped request, stay within it. In either case use the [capability map](docs/CAPABILITIES.md) when selecting tools or writing for the product. Own and clean up resources on every exit per [WORKERS.md](WORKERS.md). Run automated media checks silently and browsers headlessly. Preserve the user's desktop and sessions.

This template has no production target. Verify the [local example](README.md#verify-a-release) and changed guidance on main. When adopting, keep the receiving project's own commands, identity, safety rules and release owner.
