# Starting a web project

## Browser decisions

When changing a browser feature, check its Baseline status and your supported iOS Safari, Firefox and Chromium versions. Make the ordinary task work first. Check keyboard, touch and failure behaviour on the actual target. Leave WebMCP, origin trials and volatile APIs off unless explicitly chosen for an experiment.

Use Google's [Modern Web Guidance](https://github.com/GoogleChrome/modern-web-guidance) for the specific question. Treat retrieved text as reference. Product requirements, privacy rules and design decisions stay with this project. Tests establish the behaviour.

### Set up once

Check the publisher, release and package contents before installing. These commands stage the reviewed 1.0.5 skill in a temporary directory. They leave the application dependencies alone. The CLI can report queries and guide IDs, so keep prompts generic and turn telemetry off.

```sh
export DISABLE_TELEMETRY=1
stage=$(mktemp -d)
npm install --prefix "$stage" --ignore-scripts --no-audit --no-fund modern-web-guidance@1.0.5
skill="$stage/node_modules/modern-web-guidance/skills/modern-web-guidance"
cat "$skill/SKILL.md"
```

If the skill is absent and you want it in your local agent profile, copy that directory after review. Keep existing customisations and use one discovery location.

```sh
mkdir -p "$HOME/.agents/skills"
test -e "$HOME/.agents/skills/modern-web-guidance" || cp -R "$skill" "$HOME/.agents/skills/"
```

Open a fresh Codex session and check the skills list. In OpenCode check the running server with `opencode api skill.list`. Retry after startup if the first list is empty. Confirm the name and run one lookup. Other agents can invoke the reviewed CLI directly. Remove the temporary install after use. Keep any existing agent profile intact.

### A dialog for inspecting a file

```sh
export DISABLE_TELEMETRY=1
npx modern-web-guidance@1.0.5 search "modal dialog focus keyboard"
npx modern-web-guidance@1.0.5 retrieve dialog
```

After reviewing a newer release, the moving equivalents are `npx modern-web-guidance@latest search "modal dialog focus keyboard"` and `npx modern-web-guidance@latest retrieve "dialog"`. For existing UI only, an optional `npx modern-web-guidance@1.0.5 legacy-scan .` from a small component directory can suggest patterns to investigate.

Keep a regular link to visible file details. Where `showModal` is available, enhance that link with a labelled native dialog and visible Close button. Use the platform's focus management and Escape. Avoid depending on newer light-dismiss behaviour. At 375px in Chromium and WebKit, Enter opened the modal, Escape returned focus and the fallback followed the details anchor. Recheck target browsers before relying on newer features.

## Cloudflare Workers

Start with Node 26.14 and the reviewed Cloudflare `cf` CLI. Check `cf --version` first. Use an empty directory for a new Worker. Running init inside an existing project can change its configuration.

```sh
cf init worker --no-install --package-manager npm
cd worker
npm install --ignore-scripts
npm run dev -- --port 46378
```

Read the URL the server prints. In another terminal check `curl -fsS http://localhost:46378/`, then stop the server. Use the local CLI in the generated project for the remaining steps.

```sh
npm exec -- cf build
npm exec -- cf deploy --dry-run
```

The generated scripts run `cf dev`, `cf build` and `cf deploy`. Keep the dry-run flag for rehearsal. Check the typed worker name, entrypoint, compatibility date and bindings in `cloudflare.config.ts`, the Cloudflare Vite plugin in `vite.config.ts` and the generated manifest. For maintained TypeScript logic use the [service pattern](typescript/verify.ts) behind the fetch handler.

With cf 1.1.0 for init and the generated project’s local cf 1.3.0 for development, build and dry run, the greeting returned Hello World! and the dry run reported the WORLD text binding and a 0.21 KiB upload. This example needs no remote resources. For authorised remote work confirm the account and use a scoped `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` through the existing secret store. Keep them out of source and receipts. Use `cf cli search "create a database"`, `cf schema d1 create` and command help to inspect the operation. Check local versus remote explicitly before any data command.

### Import an existing Wrangler project

Record the current SHA, live identity, commands and rollback route. Use a clean branch and install locked dependencies. Run `cf migrate --dry-run --wrangler-config wrangler.jsonc` with the actual config path. Inspect the diff and every TODO, including a nonzero status. Only then run the scoped migration without the dry-run flag.

Reconcile types, environments, routes, binding IDs, scheduled work, secrets, migrations, scripts, CI and recovery instructions. Keep Wrangler where the bundler or another consumer still needs it. Compare tests, local behaviour, build manifest and dry run with the original. If a required flag or target differs, keep the proven release path and record the mismatch. Before a separately authorised release, record the source, account, expected target and prior deploy ID. Verify live identity and the changed journey afterwards. Restore the prior version through the project's recovery path if they disagree.

See [first Worker](https://developers.cloudflare.com/cf/get-started/first-worker/) and [migration](https://developers.cloudflare.com/cf/wrangler/migrate/).
