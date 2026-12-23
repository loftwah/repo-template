# repo-template
A repo template for me with the defaults I like.

## Verify a release

For a TypeScript project, use the contents of [typescript](typescript) as the application root alongside these repository instructions. The example compares a local copy of a build receipt with the app and full Git revision you expected. It makes no deployment or network request.

With Node 26.14 and npm 11.21.3, run these commands inside the application directory. Replace the sample values with the expected name, full lowercase revision and path to your downloaded JSON.

```sh
npm ci
npm run check
npm run verify -- sample 1111111111111111111111111111111111111111 build.json
```

A matching file contains `{"app":"sample","commit":"1111111111111111111111111111111111111111"}`. A mismatch, unreadable file or malformed revision exits nonzero. A match only identifies the file. Check the live journey separately.

[The application](typescript/verify.ts) decodes both sides and asks a service for the observed record. [The CLI](typescript/cli.ts) supplies the disk reader and runs the program. [Tests](typescript/verify.test.ts) supply records and failures in memory.

For [browser features and Cloudflare Workers](WEB.md), choose the relevant section. Other projects need neither tool.
