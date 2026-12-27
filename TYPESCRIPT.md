# TypeScript

The package includes TypeScript declarations; no separate `@types` package
is needed. The default and named imports refer to the same class.

```ts
import ElectrumDefault, { ElectrumClient } from 'electrum-wallet-api-node'
import type { ElectrumClientOptions, ElectrumRequestOptions } from 'electrum-wallet-api-node'

const options: ElectrumClientOptions = {
  url: 'http://127.0.0.1:7777',
  username: 'rpc-user',
  password: 'rpc-password'
}
const client: ElectrumClient = new ElectrumDefault(options)
const requestOptions: ElectrumRequestOptions = {
  timeout: 120000,
  signal: new AbortController().signal
}
```

`ElectrumClientOptions` defines the HTTP(S) endpoint, Basic Auth credentials, and
optional default timeout. `ElectrumRequestOptions` defines the local timeout and
abort signal for an individual call.

## RPC results

Results default to `unknown`. Narrow the result or pass a type appropriate for
your daemon version. A caller-supplied type describes the expected result without
validating it at runtime. The client does not convert values such as BTC amounts
returned as strings into numbers.

```ts
interface Balance {
  confirmed: string
  unconfirmed?: string
}

const balance = await client.getBalance<Balance>({ walletPath: '/wallet' }, requestOptions)
const ping = await client.request<boolean>('ping', undefined, requestOptions)
const info: unknown = await client.getInfo()
```

## Parameters

Named wrappers suggest known alias names and accept extensible
`ElectrumNamedParams` objects. Electrum validates the values. Both camelCase
aliases and original RPC names work with named wrappers. Generic calls take
`ElectrumRpcParams`, which allows a named object using original RPC names or a
positional array.

```ts
import type { ElectrumNamedParams, ElectrumRpcParams } from 'electrum-wallet-api-node'

const params: ElectrumNamedParams = { walletPath: '/wallet' }
const namedBalance = await client.getBalance<Balance>(params)
const rpcParams: ElectrumRpcParams = { wallet_path: '/wallet' }
const rawBalance = await client.request<Balance>('getbalance', rpcParams)
```

See the [RPC reference](./RPC_METHODS.md#parameter-aliases) for the alias table.

## Errors

Use `instanceof` with `ElectrumError`, `ElectrumTransportError`,
`ElectrumTimeoutError`, `ElectrumHttpError`, `ElectrumResponseError`, or
`ElectrumRpcError` to narrow exceptions. `ElectrumRpcErrorDetails` describes
the daemon error object, and `ElectrumRpcErrorResponse` describes the associated
response envelope. The error's `data` is `unknown`. Redaction preserves the JSON-RPC error
structure, numeric error code and response ID. Diagnostic content, including
messages and data, may be redacted and is not necessarily an exact copy of the
server response.

```ts
import { ElectrumHttpError, ElectrumRpcError } from 'electrum-wallet-api-node'
import type { ElectrumRpcErrorDetails, ElectrumRpcErrorResponse } from 'electrum-wallet-api-node'

try {
  await client.getBalance<Balance>({ walletPath: '/wallet' })
} catch (error) {
  if (error instanceof ElectrumRpcError) {
    const details: ElectrumRpcErrorDetails = error.rpcError
    const response: ElectrumRpcErrorResponse = error.response
    // Handle the daemon error using details.code and response.id.
  } else if (error instanceof ElectrumHttpError) {
    // Handle the HTTP failure using error.status.
  } else {
    throw error
  }
}
```
