# electrum-wallet-api-node

[![Tests](https://github.com/dutu/electrum-wallet-api-node/actions/workflows/nodejs-ci.yml/badge.svg)](https://github.com/dutu/electrum-wallet-api-node/actions/workflows/nodejs-ci.yml)

Lightweight Node.js client for the Electrum wallet daemon JSON-RPC API. It uses
native `fetch` and has zero runtime dependencies. The Electrum server protocol
used by electrs and ElectrumX is outside the scope of this package.

## Requirements

- Node.js 22.13.0 or later.
- An Electrum wallet daemon with the full JSON-RPC interface available over HTTP
  or HTTPS. See [daemon setup](./ADVANCED_USAGE.md#daemon-configuration).

## Installation

```sh
npm install electrum-wallet-api-node
```

## Quick start

```js
import ElectrumClient from 'electrum-wallet-api-node'
// Also available as a named import.

const client = new ElectrumClient({
  url: 'http://127.0.0.1:7777',
  username: process.env.ELECTRUM_RPC_USERNAME,
  password: process.env.ELECTRUM_RPC_PASSWORD
})

const [info, wallets] = await Promise.all([client.getInfo(), client.listWallets()])
```

## Constructor configuration

| Option | Default | Description |
| --- | --- | --- |
| `url` | Required | HTTP(S) RPC endpoint, including any reverse-proxy path. URL credentials, query strings, and fragments are rejected. |
| `username` | Required | Electrum's non-empty `rpcuser`. A Basic Auth username cannot contain a colon. |
| `password` | Required | Electrum's non-empty `rpcpassword`. Wallet passwords are separate RPC parameters. |
| `timeout` | `30000` | Integer milliseconds from 1 to 2147483647, including reading the response body. |

Settings are fixed when the client is constructed. Construction performs no network I/O.

## Public API and request conventions

Named methods use `client.method(params = {}, options = {})`. They accept
camelCase aliases such as `walletPath` and original Electrum names such as
`wallet_path`. Pass the wallet path on the daemon host to select a loaded wallet.
Electrum validates parameters and supplies defaults.

Use `client.request(method, params = {}, options = {})` to call an exact RPC name
with Electrum's own named parameters or a positional array. Requests run independently
and can be in flight concurrently. Use the local `timeout` and `signal` options to
control individual calls.

The [RPC reference](./RPC_METHODS.md) covers all 121 core commands in the pinned
Electrum master revision, plus the legacy `getWatchtowerCtn()` and `history()`
methods for daemon versions that register them.

## Response handling and errors

A successful call resolves to the original JSON-RPC result. Values use standard
JavaScript JSON parsing. TypeScript results default to `unknown`.

| Error | Meaning |
| --- | --- |
| `ElectrumTransportError` | Network or response-body read failure, or caller cancellation. |
| `ElectrumTimeoutError` | The request exceeded its client-side timeout. |
| `ElectrumHttpError` | Non-2xx HTTP status. Inspect `status`, `statusText`, and `body`. |
| `ElectrumResponseError` | Invalid JSON, malformed RPC envelope, or mismatched response ID. |
| `ElectrumRpcError` | A JSON-RPC error from Electrum. Inspect `code`, `data`, `rpcError`, and `response`. |
| `TypeError` | Invalid local configuration, parameter container, duplicate aliases, or unserializable parameters. |

All exported error classes extend `ElectrumError`. Timeout, HTTP, and response
errors also extend `ElectrumTransportError`. Constructor and named-parameter
validation can throw synchronously. Transport and RPC failures reject the promise.

## Security

Bind Electrum's RPC listener to loopback. Basic Auth travels in cleartext over HTTP.
For remote access, use a protected HTTPS reverse proxy. The client refuses redirects,
emits no logs, and redacts HTTP credentials and top-level wallet passwords in error
diagnostics. Protect successful responses and other wallet data, which can include
seeds, private keys, and transaction details.

A timeout or cancellation stops the client's wait. Electrum may continue executing
the operation. Check daemon state before repeating an operation that can change it.

## Release notes

See [GitHub Releases](https://github.com/dutu/electrum-wallet-api-node/releases).

## Documentation

- [Advanced usage](./ADVANCED_USAGE.md)
- [RPC method reference](./RPC_METHODS.md)
- [TypeScript guide](./TYPESCRIPT.md)
- [Development](./DEVELOPMENT.md)

## License

[MIT](./LICENSE)
