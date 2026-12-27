# electrum-wallet-api-node

[![Tests](https://github.com/dutu/electrum-wallet-api-node/actions/workflows/nodejs-ci.yml/badge.svg)](https://github.com/dutu/electrum-wallet-api-node/actions/workflows/nodejs-ci.yml)

**electrum-wallet-api-node** is a lightweight Node.js client for the Electrum wallet daemon JSON-RPC API. It uses native `fetch`, supports HTTP Basic Authentication and has zero runtime dependencies.

The client stays close to Electrum's API: RPC results are returned without transformation, parameter aliases are mapped at the top level and wallet operations are handled by the daemon. The Electrum server protocol used by electrs and ElectrumX is outside the scope of this package.

## Contents

* [Requirements](#requirements)
* [Installation](#installation)
* [Quick start](#quick-start)
* [Constructor configuration](#constructor-configuration)
* [Public API](#public-api)
* [Errors](#errors)
* [Security](#security)
* [Release notes](#release-notes)
* [Documentation](#documentation)
* [License](#license)

## Requirements

Node.js 22.13.0 or later is required. The package uses native ES modules and has no build step.

An Electrum wallet daemon with the full JSON-RPC interface must be available over HTTP or HTTPS. See [daemon configuration](https://github.com/dutu/electrum-wallet-api-node/blob/master/ADVANCED_USAGE.md#daemon-configuration).

## Installation

```sh
npm install electrum-wallet-api-node
```

Use a `.mjs` file or set `"type": "module"` in your application's `package.json`.

## Quick start

The package exports `ElectrumClient` as both the default and a named export. Set `ELECTRUM_RPC_USERNAME` and `ELECTRUM_RPC_PASSWORD` to your daemon's RPC credentials.

```js
import ElectrumClient from 'electrum-wallet-api-node'

const client = new ElectrumClient({
  url: 'http://127.0.0.1:7777',
  username: process.env.ELECTRUM_RPC_USERNAME,
  password: process.env.ELECTRUM_RPC_PASSWORD
})

const [info, wallets] = await Promise.all([client.getInfo(), client.listWallets()])

console.log(info, wallets)
```

## Constructor configuration

`new ElectrumClient(options)` accepts one options object:

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `url` | string | Required | HTTP or HTTPS RPC endpoint, including any reverse-proxy path. URL credentials, query strings and fragments are rejected. |
| `username` | string | Required | Electrum's non-empty `rpcuser`. A colon is not allowed. |
| `password` | string | Required | Electrum's non-empty `rpcpassword`. Wallet passwords are separate RPC parameters. |
| `timeout` | integer | `30000` | Request timeout in milliseconds (1 to 2147483647), including response body reading. |

Connection settings are fixed at construction. The constructor performs no network I/O.

## Public API

The client implements all 121 core RPC methods in the pinned Electrum 4.9.0 source revision, plus the legacy `getWatchtowerCtn()` and `history()` methods. Individual methods and their behavior depend on the running daemon version and configuration. See the [RPC method reference](https://github.com/dutu/electrum-wallet-api-node/blob/master/RPC_METHODS.md) for the full inventory, parameters, requirements and compatibility notes.

Named methods use `client.method(params = {}, options = {})`. They accept camelCase aliases such as `walletPath` and original Electrum parameter names such as `wallet_path`. Electrum validates the RPC arguments and supplies defaults.

```js
const balance = await client.getBalance({ walletPath: '/path/to/wallet' })
const version = await client.version()
```

Wallet paths refer to the daemon host, not necessarily the machine running Node.js. The wallet must already be loaded for commands that operate on it.

Use `client.request(method, params = {}, options = {})` to call any RPC by its exact registered name. It accepts a named object using Electrum's original parameter names or a positional array.

Successful calls return the JSON-RPC result directly, using standard JavaScript JSON parsing. TypeScript results default to `unknown`.

Requests execute independently and can run concurrently. Each request uses a generated UUID and validates the response ID. The client does not implement batching, automatic retries or HTTP redirect following.

Use the optional local `timeout` and `signal` request options for long-running calls. See [advanced usage](https://github.com/dutu/electrum-wallet-api-node/blob/master/ADVANCED_USAGE.md) for wallet operations, transactions, cancellation and generic RPC examples.

## Errors

All exported error classes extend `ElectrumError`. Timeout, HTTP and response errors also extend `ElectrumTransportError`.

| Error | Cause | Available details |
| --- | --- | --- |
| `TypeError` | Invalid local options or parameters, duplicate aliases or unserializable parameters | `message`, and `cause` when available |
| `ElectrumTransportError` | Connection or response-body read failure, or caller cancellation | `cause` when available |
| `ElectrumTimeoutError` | Client-side request timeout | `message`, `cause` |
| `ElectrumHttpError` | Non-2xx HTTP response, including an unfollowed redirect | `method`, `status`, `statusText`, `body` |
| `ElectrumResponseError` | Invalid JSON, malformed RPC envelope or mismatched response ID | `message`, and parsing `cause` when available |
| `ElectrumRpcError` | Valid JSON-RPC error response | `method`, `code`, `data`, `rpcError`, `response` |

Constructor and named-parameter validation can throw synchronously. Request option validation and transport, HTTP and RPC failures reject the returned promise.

## Security

Bind Electrum's RPC listener to loopback. HTTP Basic Authentication does not encrypt credentials; use a protected HTTPS reverse proxy for remote access.

RPC credentials can grant access to wallet secrets and spending operations. The client emits no logs and redacts known HTTP credentials and top-level named wallet passwords from error diagnostics. Other sensitive wallet data can still appear in diagnostics. Protect requests, responses and logs.

Timeouts and cancellation stop the client's wait, not necessarily the daemon's execution. Check daemon state before repeating an operation that can change it.

## Release notes

See [GitHub Releases](https://github.com/dutu/electrum-wallet-api-node/releases) for notable changes and migration notes. A separate changelog is not maintained.

## Documentation

* [Advanced usage](https://github.com/dutu/electrum-wallet-api-node/blob/master/ADVANCED_USAGE.md)
* [RPC method reference](https://github.com/dutu/electrum-wallet-api-node/blob/master/RPC_METHODS.md)
* [TypeScript declarations](https://github.com/dutu/electrum-wallet-api-node/blob/master/TYPESCRIPT.md)
* [Development and testing](https://github.com/dutu/electrum-wallet-api-node/blob/master/DEVELOPMENT.md)

## License

[MIT](./LICENSE)
