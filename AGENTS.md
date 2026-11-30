# AGENTS.md

`@cubicecho/graphql-codegen-field-descriptions`: a GraphQL Code Generator plugin that emits SDL field
descriptions as a runtime map.

## Commands

| | |
| --- | --- |
| `npm ci` | install from the lockfile |
| `npm run check` | Biome lint, format and import order, writing nothing; CI runs the same |
| `npm run format` | Biome, writing formatting fixes |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run typecheck:tests` | the same over `tsconfig.tests.json` |
| `npm test` | Vitest, one pass |
| `npm run coverage` | Vitest with v8 coverage; fails under the thresholds in `vitest.config.ts` |
| `npm run build` | ESM to `dist/esm`, CommonJS to `dist/cjs`, then `scripts/postbuild.mjs` |
| `npm run llms` | writes `llms.txt` from `_agents/docs/` and `_agents/llms.json`; gitignored |
| `npm run docs:check` | page sizes, links, the README pointer, and what ships; run `llms` first |

`prepack` runs `build` and `llms`, so the published `llms.txt` always matches.

## Stack

Strict TypeScript, ESM source, Vitest, Biome. The package supports Node >= 20; the docs scripts need
Node 22 or later. `graphql` and `@graphql-codegen/plugin-helpers` are peer dependencies, and there are
no runtime ones.

There is also a CommonJS build because codegen loads plugins with `require` in a CommonJS project.
`scripts/postbuild.mjs` writes the `package.json` in each `dist/` folder that marks its module type.

## Layout

| Path | Holds |
| --- | --- |
| `src/` | the plugin, in one file |
| `test/` | Vitest, run against schemas built in the test |
| `scripts/` | the post-build step; doesn't ship |
| `_agents/llms.json` | settings for `agent-docs llms`; doesn't ship |
| `_agents/docs/` | pages for agents using the package; they ship with it |

## Always

- Run `npm run check`, `npm run typecheck`, `npm run typecheck:tests` and `npm test` before a commit, and
  `npm run llms` and `npm run docs:check` after a docs change.
- Update `_agents/docs/` with an API change. The README keeps the pitch, the install and one quick start,
  with absolute links.
- Keep a doc comment on every named export and option. They ship in `dist/**/*.d.ts`, and `llms.txt` points
  there for the API.
- Keep the import paths in `_agents/llms.json` in step with `exports` in `package.json`. The export index
  is off because `agent-docs` maps `dist/x` to `src/x`, and this build puts `src/` in `dist/esm`.
- Add a test for every option and every rule about what the map includes.

## Ask first

- A new dependency, or a wider or narrower peer range.
- A change to an option, its default, or the shape of the generated file: consumers' code is written
  against it.

## Never

- Hand-edit or commit `llms.txt`, `_agents/docs/exports/` or `dist/`.
- Edit the version or `CHANGELOG.md`, or write the version in prose. Releases write those.

## Git

Conventional Commits. On `main` they drive semantic-release, which publishes to npm and cuts the GitHub
release. npm matches its trusted publisher to the workflow by file name, so `release.yml` can't be renamed.
