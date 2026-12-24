# Resume a task on a fresh machine

This is the worker contract for [shared policy #2](https://github.com/loftwah/repo-template/issues/2) and [worker isolation #3](https://github.com/loftwah/repo-template/issues/3). Keep a reviewed local copy or pointer with its revision when adopting it. Keep the project's permissions, deployment path, tests and product rules.

## Start with the issue

Check the account and repository, the current base and the thread. For example, inside the template checkout use these read-only commands.

```sh
gh api user --jq .login
gh repo view --json nameWithOwner,defaultBranchRef
gh issue view 3 --json title,body,comments
gh api --paginate 'repos/loftwah/repo-template/issues?state=open&per_page=100' --jq '.[] | [.number, .title, .html_url] | @tsv'
git worktree list
git status --short
```

The paginated list includes PRs. Inspect overlapping files, dependencies and reviews. Compare any older handoff with current code and recent merges. Preserve the original authors and unrelated work. A local queue can order ready work. GitHub remains authoritative. Reconcile live outcomes there before retiring a historical ledger. Keep the historical evidence.

## Own the whole workspace

A worktree separates files, but two previews can still fight over a port. Use the smallest adequate boundary, from a local worktree to a disposable VM. The executor does not change the task, the permissions or the release owner. No specific hosting provider is required.

- Pin the source revision. Check for sparse paths and missing objects before trusting a local clone. Use the project lockfile. Give each worker a private writable dependency tree, browser profile, build output, temporary directory and cache namespace where concurrent writes could collide.
- Bind a loopback listener to port zero and read back the assigned address while it remains bound. Record the child handle, process group, start time, checkout and owned paths at creation. Keep tabs and media in the worker's own silent browser context.
- Use available capacity for independent work within the current limit. Refill a free slot when another task is ready. Agree who writes shared files and serialise promotion to the same destination. A finite release list ends when its blockers are resolved. Keep optional ideas separate.

## Finish or recover

Verify the changed behaviour and the final revision. Record what landed, what another worker can consume and what must wait. If a review is still pending, check the actual requirements on the latest head. Bound the wait. A timeout, missing reviewer or failed check grants no approval. Keep independent work moving. Merge and release only within existing authority. Keep owner decisions, taste and device claims distinct from verified results.

In the existing cleanup path, handle success, failure, cancellation and timeout. Stop owned audio, close owned contexts and tabs, stop and reap owned children, then confirm listeners are gone. Preserve evidence and any unmerged work before removing temporary copies. On restart, reconcile recorded ownership with the current process identity, path and start time. A reused PID, an occupied port or an unfamiliar file is insufficient evidence to remove anything. Leave shared caches, user data and release receipts alone. Bound scratch retention by the task lifetime. Keep a named recovery path for anything that cannot safely be removed.

For a browser project, run two independent previews at once with distinct listeners, profiles and process groups. Close one. Reload the other and check its existing session still works. Repeat with a failed task. A second worktree by itself proves only file separation.

## Deferred decisions

Do not add a second backlog, a synchronisation service or Beads. Reconsider tracking only with a separate owner-approved case showing a measured failure of the current approach.

Keep Jev out of the runtime and tooling. A separate evaluation would need a supported public interface, documented costs and credentials, a representative workload, calibrated accuracy, measured latency and cost, and a safe fallback. Keep game rules deterministic.

## Commit credit

Use the [portfolio provenance rule](https://github.com/loftwah/woodhouse-new/blob/0205b7a4e079cb9a9c8f21524b205c63a5a75417/docs/AGENT_INDEX.md#git-identity-and-provenance). In a new project, select an explicitly approved verified owner address, account-specific GitHub noreply address or genuine bot identity. In an existing project, confirm the project's approved identity before using it. Never copy a contributor's identity from history. Keep lane labels in branch names and work records.

Check both effective values inside the worker. Environment overrides can supersede repository settings. Keep private addresses out of reports.

```sh
git var GIT_AUTHOR_IDENT
git var GIT_COMMITTER_IDENT
```

Compare each with the approved identity for its role. If either differs, correct the originating task configuration or remove the incorrect per-command override. Check again before writing a commit. Preserve genuine authors and co-author trailers when resuming another person's work. Add credit only for actual participation.

A Git author claims the work. The committer records the revision. Neither field proves who authenticated the push, reviewed the change or merged it. An invented noreply address can match a stranger, as [the attribution incident](https://github.com/loftwah/woodhouse-new/issues/249) showed. Inspect the diff, PR, permissions and push evidence before treating a mismatch as an access incident. Preserve published history.

The [account check and regression cases](https://github.com/loftwah/woodhouse-new/blob/0205b7a4e079cb9a9c8f21524b205c63a5a75417/scripts/check-git-identity.test.mjs) distinguish an invented lane address from the account's numeric noreply or verified address. Missing access to private email records leaves identity unconfirmed. Use existing approval evidence without expanding permissions. [App Composer #478](https://github.com/loftwah/app-composer/issues/478) shows how a project can apply its own approved list.

Run automated browsers headlessly and route audio to a silent sink. Verify decoded sound, timing and control behaviour independently of speaker output. Keep user volume, focus and clipboard untouched. Bound scratch files and log size before starting. Inspect the exact proposed cleanup list first. Preserve unexpected entries, originals, Git metadata, local databases, .wrangler state, release evidence and user sessions. Record what stopped, what disappeared and what remains with its recovery path.
