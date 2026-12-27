# Development

Use Node.js 22.13.0 or later and npm. The package uses native ES modules, has
no build step and has no runtime dependencies. Install the locked development
dependencies and run the offline checks.

```sh
npm ci
npm test
npm run test:types
npm run test:package
```

## Project structure

| Path | Contents |
| --- | --- |
| `src/` | ESM client, transport, parameter mapping, error classes, redaction, and TypeScript declarations. |
| `test/unit/` | Offline tests using mock responses and temporary loopback HTTP listeners. |
| `test/fixtures/` | Pinned upstream RPC inventory used by the coverage tests. |
| `test/integration/` | Opt-in tests against a configured Electrum daemon. |
| `test/types/` | Strict TypeScript consumer checks for NodeNext and bundler resolution. |
| `test/package/` | Tarball contents, clean installation, and import checks. |

## Integration tests

Use a full Electrum daemon with its TCP RPC listener and Basic Auth configured.
Set `ELECTRUM_RPC_URL`, `ELECTRUM_RPC_USERNAME`, and `ELECTRUM_RPC_PASSWORD` in the
test environment. The suite skips when the URL is unset and reports missing
credentials when the URL is set.

```sh
npm run test:integration
```

The suite calls only `ping`, `getinfo`, `version` and `list_wallets`. It also
checks rejection of an invalid Basic Auth password and a read-only call with an
unexpected parameter. No wallet needs to be loaded; no wallet state changes are
performed. Keep RPC credentials out of version control.

## Updating RPC coverage

1. Pin an official Electrum revision and inspect `electrum/commands.py`,
   `electrum/daemon.py`, and `electrum/version.py`. Check the registration decorator,
   command bodies and delegated helpers, and the full and minimal daemon setup.
2. Update `test/fixtures/electrum-rpc.json` with the RPC names, Python signature order
   and defaults, flags, and function definition lines. Record the source revision and
   the version reported by that revision. Record removed RPCs separately if a wrapper
   still supports older daemons. For the JSON API, record the decorator's external
   `wallet_path` parameter in place of its internal Python `wallet` argument.
3. Update wrappers, declarations, and the [RPC reference](./RPC_METHODS.md) together
   when a command changes. Keep one overview and one signature row per registered
   command, check alias spellings and requirements, and link each row to its
   definition at the pinned revision. Document version-specific behavior alongside
   the supported commands and update the README count.
4. Run `npm test` and `npm run test:types`. Coverage tests exercise every fixture
   command with camelCase and raw RPC parameter names, no injected command defaults,
   and per-call request options.

## Package verification

```sh
npm pack --dry-run
npm run test:package
```

The packed installation test creates a tarball, verifies the publication
allowlist, and installs it into a temporary consumer with offline npm.
It checks both ESM imports and the installed runtime dependency tree. The
tarball includes the runtime source, declarations, license and all five Markdown
documentation files; tests and fixtures are excluded.

## Continuous integration

GitHub Actions uses `npm ci` and checks runtime behavior and declarations on
Node.js 22, 24, and 26. A separate job tests packed installation on the minimum
supported Node.js version. Live RPC tests require an explicitly configured daemon.

## Releases

Update the version in `package.json` and `package-lock.json` together. Run the
unit, type, and package checks and verify against a configured Electrum daemon
when available. After merging the release changes, tag the release, publish
the npm package, and publish the release notes on
[GitHub Releases](https://github.com/dutu/electrum-wallet-api-node/releases).
