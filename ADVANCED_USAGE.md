# Advanced usage

## Daemon configuration

Start Electrum in full daemon mode. Normal mainnet GUI startup provides a minimal
RPC interface with only `ping` and `gui`. A successful ping can therefore come from
a process that rejects wallet commands. See the [Electrum startup code](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/run_electrum).

Stop any existing Electrum process before changing its RPC listener. On versions
that provide `--rpcsock`, select TCP explicitly because Unix platforms can default
to a Unix socket.

```sh
electrum daemon -d --rpcsock tcp --rpchost 127.0.0.1 --rpcport 7777
```

Check `electrum daemon --help` for the flags supported by your installed version.
Use the `rpcuser` and `rpcpassword` from the daemon's configuration as the client's
`username` and `password`. The port in the client URL must match the daemon's RPC
port (7777 in this example). Electrum can generate these credentials when they are
unset. Configure them while the daemon is stopped. Electrum's offline
`electrum -o setconfig` command can update settings. Protect the configuration file
and avoid exposing a password through shell history or command-line arguments.

## Wallet selection, loading, and synchronization

`walletPath` refers to a file on the daemon's filesystem. Electrum selects its
configured default path when you omit it. Use `listWallets()` to find loaded
wallets and their paths. Load a wallet explicitly if it is not already loaded.

```js
const walletPath = '/path/on/daemon/host/to/wallet'
await client.loadWallet({ walletPath, password: process.env.ELECTRUM_WALLET_PASSWORD })
await client.waitForSync({ walletPath }, { timeout: 120000 })
const balance = await client.getBalance({ walletPath })
```

Pass a wallet password when required by the command. Electrum also supports
`unlock()`, which stores the password in the loaded wallet's memory for later
commands. Loading returns while synchronization proceeds in the background.
Use `isSynchronized({ walletPath })` for an immediate status check. Use
`closeWallet({ walletPath })` to unload the wallet when appropriate.

## Creating, signing, and broadcasting transactions

Electrum builds the transaction and normally signs it when you call `payTo()` or
`payToMany()`. To keep the steps explicit, pass `unsigned: true`, review the
transaction, then sign and broadcast it in separate calls.

```js
const unsignedTx = await client.payTo({
  walletPath,
  destination: recipientAddress,
  amount: '0.01000001',
  feeRate: '2.5',
  unsigned: true
})

// Review the outputs and fee before signing.
const signedTx = await client.signTransaction({
  walletPath,
  tx: unsignedTx,
  password: process.env.ELECTRUM_WALLET_PASSWORD
})

// Broadcast only after verifying the signed transaction is ready to send.
const txid = await client.broadcast({ tx: signedTx })
```

For multiple recipients, pass `outputs: [[firstAddress, '0.01000001'],
[secondAddress, '0.02000002']]` to `payToMany()`. The `addTransaction: true` option
adds the created transaction to wallet history. Broadcasting is a separate RPC.

Use decimal strings for BTC amounts and fee rates to avoid JavaScript rounding.
The `amount` and absolute `fee` are in BTC; `feeRate` is in sat/vB
(satoshis per virtual byte). Electrum accepts its maximum-spend syntax, such as `amount: '!'`.
Other RPCs can use different units, such as `getFeeRate()` returning a `sat/kvB`
field (satoshis per kilovirtualbyte). Preserve string-valued results where
precision matters.

### UTXO selection and change addresses

Inspect wallet outputs with `listUnspent({ walletPath })`. To restrict spending
to specific UTXOs, pass `fromCoins` as a comma-separated string of wallet
`txid:vout` outpoints. To restrict source addresses, pass a comma-separated string
as `fromAddr`. Leave `changeAddr` unset to use Electrum's change selection.

```js
const unsignedTx = await client.payTo({
  walletPath,
  destination: recipientAddress,
  amount: '0.01',
  fromCoins: 'first-txid:0,second-txid:1',
  changeAddr: changeAddress,
  unsigned: true
})
```

## Per-request timeouts and cancellation

The second argument of named wrappers and the third argument of `request()` take
`timeout` and `signal`. The client timeout is in milliseconds and includes reading
the response body. An omitted or undefined timeout uses the constructor default.
RPC arguments such as `lnPay()`'s own `timeout` belong in the parameter object and
follow the daemon's behavior.

```js
const controller = new AbortController()
const pending = client.waitForSync({ walletPath }, {
  timeout: 120000,
  signal: controller.signal
})
// Call controller.abort() when the caller needs to stop waiting.
const synced = await pending
```

An already aborted signal prevents the request from being sent. The first event
wins when timeout and cancellation race. Local timeouts reject with `ElectrumTimeoutError`. Caller cancellation rejects
with `ElectrumTransportError` and a sanitized cause from the abort reason.

Electrum can continue executing after the client disconnects. Check daemon state
before repeating operations such as transaction broadcasts, payments, and wallet
changes. The client does not automatically retry RPC calls.

## Parameter aliases and generic RPC calls

Named methods map top-level aliases such as `feeRate` to `feerate` and `walletPath`
to `wallet_path`. Use a single spelling per parameter. Unknown names and nested
keys are forwarded unchanged, including keys within `configOptions` and transaction
JSON. See [the alias table](./RPC_METHODS.md#parameter-aliases).

```js
const balance = await client.request('getbalance', { wallet_path: walletPath })
const policy = await client.request('getconfig', ['fee_policy'])
const version = await client.request('version')
```

Generic calls use exact RPC names and accept named objects or positional arrays.
For wallet selection and wallet passwords, prefer named parameters using
Electrum's original names (for example, `wallet_path` and `password`). The daemon's
command decorator handles these as keyword arguments, and passwords supplied in
positional arrays are not covered by the client's named-password redaction.

Omitted params become `{}`. JSON serialization omits object properties with
`undefined` values and preserves `null`, `false`, zero and empty strings. Arrays
containing `undefined` or holes are rejected, including nested arrays. Use named
parameters when you need to omit an optional argument.

Use `version()` to check the running daemon's version and `help()` to discover
registered commands. Electrum 4.9.0 reports an unregistered RPC method as HTTP 500,
which the client reports as `ElectrumHttpError` rather than `ElectrumRpcError`.

## HTTPS reverse proxies

Electrum's native TCP RPC listener uses HTTP. For remote access, keep it bound to
loopback and point the client at a protected HTTPS reverse proxy. Use the exact
proxy endpoint in `url`. Configure it to forward JSON-RPC POST requests and Basic
Auth to the daemon's root endpoint. Node's native TLS verification applies. For a
private CA, configure Node with `NODE_EXTRA_CA_CERTS` at process startup.

Limit RPC access to trusted callers. Daemon RPC credentials can grant access to
spend funds, read secrets, modify wallets, and stop the process. Protect requests,
successful responses, and server logs. Error redaction covers known HTTP credentials and top-level named
wallet passwords (`password` and `new_password`, including the `newPassword` alias).
It is not a general-purpose secret filter: positional passwords, nested values,
seeds, private keys and other sensitive wallet data may still appear in diagnostics.
