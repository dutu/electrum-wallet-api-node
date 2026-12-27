# RPC methods

The inventory is based on [Electrum 4.9.0](https://github.com/spesmilo/electrum/tree/4.9.0).
Source links use the pinned [master revision `22074e98697dcbfd0503d066fbcb1c6c989bc461`](https://github.com/spesmilo/electrum/commit/22074e98697dcbfd0503d066fbcb1c6c989bc461), inspected on 2026-12-27. Its `commands.py` and `daemon.py` are identical to the release tag.
Available commands, parameters and results can vary with the daemon version and configuration.

The package covers all **121 core RPC methods** registered in full mode. The
[`commands.py`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py)
file registers 118 commands. The
[`daemon.py`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/daemon.py)
file adds `ping`, `gui`, and `run_cmdline`. Use `request()` for plugin-defined
commands with their exact registered names. `dumpPrivKeys()` returns a
deprecation message. Use `getPrivateKeys()` if you need that operation.
`testInjectFeeEtas()` is an upstream diagnostic for testing.

## Method overview

Each RPC name links to its definition in the pinned revision. The full server
provides the inventory below. The minimal server registers `ping` and `gui`. See
[Parameters and requirements](#parameters-and-requirements) for signatures and
[Older versions](#older-versions) for compatibility wrappers.

### Daemon, version and command discovery

| Node.js method | Electrum RPC | Description |
| --- | --- | --- |
| `getInfo()` | [`getinfo`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L251) | Returns network connection details, blockchain heights, Electrum version and fee estimates. |
| `stop()` | [`stop`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L269) | Stops the Electrum daemon. |
| `version()` | [`version`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L779) | Returns the Electrum version string. |
| `versionInfo()` | [`version_info`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L784) | Returns version and installation details for Electrum, Python and available dependencies. |
| `help()` | [`help`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1691) | Returns the sorted names of registered Electrum commands. |
| `ping()` | [`ping`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/daemon.py#L348) | Returns `true` to confirm that the daemon RPC server responds. |
| `gui()` | [`gui`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/daemon.py#L351) | Opens a wallet window, optionally with a payment URI, in an already running GUI that supports multiple windows. |
| `runCmdline()` | [`run_cmdline`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/daemon.py#L368) | Executes a registered command using arguments and options from an Electrum configuration object. |

### Wallet lifecycle, storage and synchronization

| Node.js method | Electrum RPC | Description |
| --- | --- | --- |
| `listWallets()` | [`list_wallets`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L275) | Lists wallets loaded in the daemon with their paths, synchronization status and unlock status. |
| `loadWallet()` | [`load_wallet`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L287) | Loads a wallet into the daemon, upgrading its storage if needed. |
| `closeWallet()` | [`close_wallet`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L298) | Stops and unloads a wallet from the daemon. |
| `create()` | [`create`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L303) | Creates a new wallet file and returns its seed, storage path and creation message. |
| `restore()` | [`restore`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L325) | Creates a wallet file from a seed, master key, addresses or private keys. |
| `password()` | [`password`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L349) | Changes the wallet password and optionally its file encryption, then saves the wallet. |
| `get()` | [`get`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L369) | Returns the value stored under a key in the wallet database. |
| `unlock()` | [`unlock`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L486) | Stores the wallet password in memory for subsequent password-protected commands. |
| `isSynchronized()` | [`is_synchronized`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1610) | Returns whether the wallet is up to date. |
| `waitForSync()` | [`wait_for_sync`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1615) | Waits until the wallet is up to date and returns `true`. |

### Configuration

| Node.js method | Electrum RPC | Description |
| --- | --- | --- |
| `getConfig()` | [`getconfig`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L378) | Returns the current value of a configuration variable. |
| `setConfig()` | [`setconfig`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L422) | Sets a configuration variable, rejecting changes to RPC server settings while the daemon is running. |
| `unsetConfig()` | [`unsetconfig`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L432) | Clears a configuration variable so its default value applies. |
| `listConfig()` | [`listconfig`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L442) | Lists the available configuration variables. |
| `helpConfig()` | [`helpconfig`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L447) | Returns the description of a configuration variable or a message that no description is available. |

### Seeds, keys and addresses

| Node.js method | Electrum RPC | Description |
| --- | --- | --- |
| `makeSeed()` | [`make_seed`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L463) | Generates an Electrum seed phrase without creating a wallet. |
| `getSeed()` | [`getseed`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L812) | Returns the wallet's seed phrase. |
| `getMpk()` | [`getmpk`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L789) | Returns the wallet's master public key. |
| `getMasterPrivate()` | [`getmasterprivate`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L794) | Returns the wallet keystore's master private key. |
| `convertXkey()` | [`convert_xkey`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L799) | Re-encodes an extended public or private key with a different script-type prefix. |
| `getPrivateKeys()` | [`getprivatekeys`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L684) | Exports private keys for one or more wallet addresses. |
| `getPrivateKeyForPath()` | [`getprivatekeyforpath`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L697) | Exports the wallet private key at a derivation path. |
| `dumpPrivKeys()` | [`dumpprivkeys`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L714) | Returns a deprecation message directing callers to export keys with `getprivatekeys`. |
| `importPrivkey()` | [`importprivkey`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L818) | Imports whitespace-separated private keys into a compatible imported wallet and reports the results. |
| `getPubKeys()` | [`getpubkeys`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L727) | Returns the public keys associated with a wallet address. |
| `isMine()` | [`ismine`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L705) | Returns whether an address belongs to the wallet. |
| `validateAddress()` | [`validateaddress`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L719) | Returns whether an address is valid for the current Bitcoin network. |
| `createMultisig()` | [`createmultisig`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L634) | Builds a P2SH multisignature address and its redeem script from public keys and a signature threshold. |
| `listAddresses()` | [`listaddresses`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1183) | Lists wallet addresses with optional filters, balances and labels. |
| `createNewAddress()` | [`createnewaddress`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1324) | Derives a new receiving address beyond the wallet's existing address pool. |
| `getUnusedAddress()` | [`getunusedaddress`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1359) | Returns the first receiving address unused by transactions or payment requests, or `null` if none is available. |
| `changeGapLimit()` | [`changegaplimit`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1329) | Changes a deterministic wallet's gap limit after explicit acknowledgement. |
| `getMinAcceptableGap()` | [`getminacceptablegap`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1348) | Returns the minimum gap limit sufficient to discover all known addresses in a synchronized deterministic wallet. |

### Message signing and encryption

| Node.js method | Electrum RPC | Description |
| --- | --- | --- |
| `signMessage()` | [`signmessage`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L875) | Signs a message with the private key for a wallet address and returns a base64-encoded signature. |
| `verifyMessage()` | [`verifymessage`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L895) | Verifies a base64-encoded message signature against an address and the original message. |
| `encrypt()` | [`encrypt`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1236) | Encrypts a message with a supplied public key. |
| `decrypt()` | [`decrypt`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1250) | Decrypts a message with the wallet private key corresponding to the supplied public key and returns UTF-8 text. |

### Wallet balances, coins and freezing

| Node.js method | Electrum RPC | Description |
| --- | --- | --- |
| `getBalance()` | [`getbalance`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L736) | Returns the confirmed wallet balance and any nonzero unconfirmed, unmatured and Lightning balances. |
| `listUnspent()` | [`listunspent`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L491) | Lists the wallet's unspent transaction outputs with values formatted in BTC. |
| `freeze()` | [`freeze`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L647) | Freezes a wallet address to exclude its funds from normal coin selection. |
| `unfreeze()` | [`unfreeze`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L656) | Removes the frozen state from a wallet address. |
| `freezeUtxo()` | [`freeze_utxo`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L665) | Freezes an individual wallet output to exclude it from normal coin selection. |
| `unfreezeUtxo()` | [`unfreeze_utxo`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L675) | Removes the frozen state from an individual wallet output. |

### Network queries and address notifications

| Node.js method | Electrum RPC | Description |
| --- | --- | --- |
| `getAddressHistory()` | [`getaddresshistory`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L475) | Queries the server for an arbitrary address's transaction history without SPV verification. |
| `getAddressUnspent()` | [`getaddressunspent`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L503) | Queries the server for an arbitrary address's unspent outputs without SPV verification. |
| `getAddressBalance()` | [`getaddressbalance`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L750) | Queries the server for an arbitrary address's confirmed and unconfirmed balances without SPV verification. |
| `getMerkle()` | [`getmerkle`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L764) | Retrieves a transaction's Merkle branch from the server for a specified block height. |
| `getServers()` | [`getservers`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L774) | Returns known Electrum servers that are candidates for connecting. |
| `notify()` | [`notify`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1593) | Starts HTTP POST notifications for address status changes, or stops watching when the callback URL is empty. |

### On-chain transactions and fees

| Node.js method | Electrum RPC | Description |
| --- | --- | --- |
| `serialize()` | [`serialize`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L514) | Builds a serialized transaction from a JSON template and signs inputs for which the template supplies private keys. |
| `deserialize()` | [`deserialize`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L613) | Parses a serialized transaction and returns its JSON representation. |
| `signTransactionWithPrivkey()` | [`signtransaction_with_privkey`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L573) | Signs matching transaction inputs with supplied private keys and returns the serialized transaction. |
| `signTransaction()` | [`signtransaction`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L601) | Signs a transaction with the wallet and returns its serialized form. |
| `payTo()` | [`payto`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L929) | Builds a transaction to one destination, signs it unless requested otherwise and optionally saves it without broadcasting. |
| `payToMany()` | [`paytomany`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L961) | Builds a transaction with multiple destination outputs, signs it unless requested otherwise and optionally saves it without broadcasting. |
| `sweep()` | [`sweep`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L850) | Builds a signed transaction spending outputs controlled by supplied private keys to a destination without broadcasting it. |
| `bumpFee()` | [`bumpfee`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1046) | Builds a higher-fee replacement for an unconfirmed transaction and optionally signs it without broadcasting. |
| `dsCancel()` | [`dscancel`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1072) | Builds an RBF replacement spending an eligible unconfirmed transaction's inputs back to the wallet without broadcasting. |
| `broadcast()` | [`broadcast`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L623) | Broadcasts a transaction to the network and returns its transaction ID. |
| `getTransaction()` | [`gettransaction`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1217) | Retrieves a serialized transaction from the wallet or server and checks that its ID matches the requested ID. |
| `addTransaction()` | [`addtransaction`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1552) | Adds a transaction to wallet history without broadcasting and returns its ID or `false` if it was not added. |
| `removeLocalTx()` | [`removelocaltx`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1663) | Removes a local transaction and its dependent transactions from the wallet. |
| `getTxStatus()` | [`get_tx_status`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1678) | Returns the confirmation count of a transaction in the wallet. |
| `getFeeRate()` | [`getfeerate`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1623) | Returns the configured fee policy and its current fee estimate in satoshis per kilovirtualbyte. |
| `testInjectFeeEtas()` | [`test_inject_fee_etas`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1640) | Injects ETA-based fee estimates into the network object for testing, filling missing longer targets with the default relay fee. |

### History and currency conversion

| Node.js method | Electrum RPC | Description |
| --- | --- | --- |
| `onchainHistory()` | [`onchain_history`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1092) | Returns wallet on-chain transaction history with optional time or height filters, fiat values and input/output details. |
| `onchainCapitalGains()` | [`onchain_capital_gains`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1016) | Returns on-chain capital gains calculated using UTXO pricing, optionally restricted to a year. |
| `lightningHistory()` | [`lightning_history`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1134) | Returns the wallet's Lightning history sorted by timestamp. |
| `convertCurrency()` | [`convert_currency`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L2223) | Converts a currency amount using cached spot quotes from the enabled exchange-rate source. |

### Labels and contacts

| Node.js method | Electrum RPC | Description |
| --- | --- | --- |
| `setLabel()` | [`setlabel`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1141) | Sets a wallet label for an item such as an address or transaction ID. |
| `listContacts()` | [`listcontacts`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1152) | Returns the wallet's stored contacts. |
| `searchContacts()` | [`searchcontacts`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1170) | Returns contacts whose names contain the query, ignoring case. |
| `getOpenAlias()` | [`getopenalias`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1157) | Resolves an address, stored contact or OpenAlias name through the wallet's contact resolver. |

### Payment requests and outgoing invoices

| Node.js method | Electrum RPC | Description |
| --- | --- | --- |
| `addRequest()` | [`add_request`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1365) | Creates and exports a saved incoming on-chain or Lightning payment request, or returns `false` when no receiving address is available. |
| `getRequest()` | [`get_request`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1264) | Returns the exported details of a saved incoming payment request. |
| `getInvoice()` | [`get_invoice`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1275) | Returns the exported details of a saved outgoing payment invoice. |
| `listRequests()` | [`list_requests`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1300) | Lists saved incoming payment requests with optional payment-status filtering. |
| `listInvoices()` | [`list_invoices`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1312) | Lists saved outgoing payment invoices with optional payment-status filtering. |
| `deleteRequest()` | [`delete_request`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1565) | Removes a saved incoming payment request. |
| `deleteInvoice()` | [`delete_invoice`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1573) | Removes a saved outgoing payment invoice. |
| `clearRequests()` | [`clear_requests`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1581) | Removes all saved incoming payment requests. |
| `clearInvoices()` | [`clear_invoices`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1587) | Removes all saved outgoing payment invoices. |

### Lightning payments and hold invoices

| Node.js method | Electrum RPC | Description |
| --- | --- | --- |
| `decodeInvoice()` | [`decode_invoice`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1777) | Decodes a BOLT11 Lightning invoice into a JSON representation. |
| `lnPay()` | [`lnpay`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1787) | Saves and attempts to pay a BOLT11 invoice, returning the payment hash, success status, preimage and attempt log. |
| `addHoldInvoice()` | [`add_hold_invoice`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1393) | Creates a Lightning hold invoice for a supplied payment hash that requires manual settlement. |
| `settleHoldInvoice()` | [`settle_hold_invoice`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1446) | Supplies the preimage for a fully received hold invoice without waiting for its HTLCs to settle. |
| `cancelHoldInvoice()` | [`cancel_hold_invoice`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1470) | Cancels an unsettled hold invoice and waits until its complete multipart payment is no longer pending. |
| `checkHoldInvoice()` | [`check_hold_invoice`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1494) | Returns a hold invoice's status, received amount and available invoice, HTLC-expiry or settlement details. |
| `exportLightningPreimage()` | [`export_lightning_preimage`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1538) | Returns the stored preimage for a Lightning payment hash, or `null` if it is unknown. |
| `enableHtlcSettle()` | [`enable_htlc_settle`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1907) | Toggles the wallet Lightning worker's HTLC settlement flag for regtest diagnostics. |

### Lightning peers, routing and onion messages

| Node.js method | Electrum RPC | Description |
| --- | --- | --- |
| `nodeId()` | [`nodeid`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1842) | Returns the wallet's Lightning node public key with its configured listening address appended when present. |
| `addPeer()` | [`add_peer`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1698) | Connects the wallet or gossip worker to a Lightning peer and waits for initialization. |
| `listPeers()` | [`list_peers`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1737) | Lists the wallet or gossip worker's Lightning peers with connection, feature and channel details. |
| `gossipInfo()` | [`gossip_info`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1715) | Returns Lightning gossip reception, channel database and forwarding statistics. |
| `clearLnBlacklist()` | [`clear_ln_blacklist`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1916) | Clears the Lightning path finder's blacklist if a path finder exists. |
| `resetLiquidityHints()` | [`reset_liquidity_hints`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1921) | Resets Lightning routing liquidity hints and clears the path finder's blacklist if a path finder exists. |
| `sendOnionMessage()` | [`send_onion_message`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L2265) | Attempts to send a text onion message to a node or blinded path and reports whether sending raised an error. |
| `getBlindedPathVia()` | [`get_blinded_path_via`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L2296) | Creates a serialized blinded path to the wallet's node through a directly connected introduction peer. |

### Lightning channels and backups

| Node.js method | Electrum RPC | Description |
| --- | --- | --- |
| `openChannel()` | [`open_channel`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1753) | Opens a funded Lightning channel with a peer and returns the funding outpoint. |
| `listChannels()` | [`list_channels`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1848) | Lists wallet Lightning channels with optional filters and their states, balances and commitment numbers. |
| `closeChannel()` | [`close_channel`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1927) | Closes a Lightning channel cooperatively or forcibly and returns the closing transaction ID. |
| `deleteChannel()` | [`delete_channel`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1943) | Removes a Lightning channel from the wallet only when its state permits deletion. |
| `requestForceClose()` | [`request_force_close`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1979) | Asks the remote peer to force-close a channel known to the wallet or its backups. |
| `getChannelCtx()` | [`get_channel_ctx`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L2015) | Returns the serialized local force-close commitment transaction after explicit acknowledgement, without broadcasting it. |
| `listChannelHtlcs()` | [`list_channel_htlcs`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L2035) | Lists a channel's settled, inflight and failed HTLCs with direction, amount, timestamp and payment hash. |
| `rebalanceChannels()` | [`rebalance_channels`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L2065) | Attempts to move Lightning liquidity between two wallet channels and returns success status and an attempt log. |
| `listChannelBackups()` | [`list_channel_backups`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1892) | Lists the wallet's Lightning channel backups with their identifiers and states. |
| `exportChannelBackup()` | [`export_channel_backup`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1995) | Returns an encrypted static backup of a wallet Lightning channel. |
| `importChannelBackup()` | [`import_channel_backup`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L2008) | Imports an encrypted Lightning channel backup into the wallet. |
| `deleteChannelBackup()` | [`delete_channel_backup`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1961) | Removes a Lightning channel backup from the wallet only when it is eligible for deletion. |

### Submarine swaps

| Node.js method | Electrum RPC | Description |
| --- | --- | --- |
| `getSubmarineSwapProviders()` | [`get_submarine_swap_providers`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L2092) | Queries Nostr relays for submarine swap providers and returns their advertised fees and amount limits. |
| `normalSwap()` | [`normal_swap`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L2118) | Exchanges on-chain BTC for Lightning BTC through the configured provider, or calculates amounts for a dry run. |
| `reverseSwap()` | [`reverse_swap`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L2166) | Exchanges Lightning BTC for on-chain BTC through the configured provider, or calculates amounts and prepayment for a dry run. |

## Parameters and requirements

All Node.js RPC methods listed below follow
`client.method(params = {}, options = {})`. The first object contains only
Electrum named arguments. The optional second object supports only local
`timeout` (milliseconds) and `signal` (standard `AbortSignal`) configuration;
Electrum receives only the first object. Named parameter order is immaterial.
The generic `request(method, params, options)` also accepts positional arrays
and uses Electrum's original parameter names. See [advanced usage](./ADVANCED_USAGE.md)
for examples and request controls.

The table lists JavaScript parameter names in upstream signature order. A `*`
marks an upstream required parameter. Unmarked parameters have upstream defaults.

Requirements are derived from Electrum's registration flags and daemon methods.
They describe prerequisites, not every possible daemon-side restriction. "Network"
indicates a command requiring the daemon/network context, not necessarily an active
server connection. A wallet password may be supplied explicitly or obtained from
an already unlocked wallet, where supported.

| JavaScript method | Electrum RPC | Named parameters | Requirements |
| --- | --- | --- | --- |
| `getInfo()` | [`getinfo`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L251) | None | network |
| `stop()` | [`stop`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L269) | None | network |
| `listWallets()` | [`list_wallets`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L275) | None | network |
| `loadWallet()` | [`load_wallet`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L287) | `walletPath`, `password` | network |
| `closeWallet()` | [`close_wallet`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L298) | `walletPath` | network |
| `create()` | [`create`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L303) | `passphrase`, `password`, `encryptFile`, `seedType`, `walletPath` | None |
| `restore()` | [`restore`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L325) | `text*`, `passphrase`, `password`, `encryptFile`, `walletPath` | None |
| `password()` | [`password`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L349) | `password`, `newPassword`, `encryptFile`, `walletPath` | loaded wallet, wallet password if encrypted |
| `get()` | [`get`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L369) | `key*`, `walletPath` | loaded wallet |
| `getConfig()` | [`getconfig`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L378) | `key*` | None |
| `setConfig()` | [`setconfig`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L422) | `key*`, `value*` | None |
| `unsetConfig()` | [`unsetconfig`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L432) | `key*` | None |
| `listConfig()` | [`listconfig`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L442) | None | None |
| `helpConfig()` | [`helpconfig`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L447) | `key*` | None |
| `makeSeed()` | [`make_seed`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L463) | `nbits`, `language`, `seedType` | None |
| `getAddressHistory()` | [`getaddresshistory`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L475) | `address*` | network |
| `unlock()` | [`unlock`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L486) | `walletPath`, `password` | loaded wallet, wallet password if encrypted |
| `listUnspent()` | [`listunspent`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L491) | `walletPath` | loaded wallet |
| `getAddressUnspent()` | [`getaddressunspent`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L503) | `address*` | network |
| `serialize()` | [`serialize`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L514) | `jsonTx*` | None |
| `signTransactionWithPrivkey()` | [`signtransaction_with_privkey`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L573) | `tx*`, `privkey*` | None |
| `signTransaction()` | [`signtransaction`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L601) | `tx*`, `password`, `walletPath`, `ignoreWarnings` | loaded wallet, wallet password if encrypted |
| `deserialize()` | [`deserialize`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L613) | `tx*` | None |
| `broadcast()` | [`broadcast`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L623) | `tx*` | network |
| `createMultisig()` | [`createmultisig`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L634) | `num*`, `pubkeys*` | None |
| `freeze()` | [`freeze`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L647) | `address*`, `walletPath` | loaded wallet |
| `unfreeze()` | [`unfreeze`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L656) | `address*`, `walletPath` | loaded wallet |
| `freezeUtxo()` | [`freeze_utxo`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L665) | `coin*`, `walletPath` | loaded wallet |
| `unfreezeUtxo()` | [`unfreeze_utxo`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L675) | `coin*`, `walletPath` | loaded wallet |
| `getPrivateKeys()` | [`getprivatekeys`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L684) | `address*`, `password`, `walletPath` | loaded wallet, wallet password if encrypted |
| `getPrivateKeyForPath()` | [`getprivatekeyforpath`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L697) | `path*`, `password`, `walletPath` | loaded wallet, wallet password if encrypted |
| `isMine()` | [`ismine`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L705) | `address*`, `walletPath` | loaded wallet |
| `dumpPrivKeys()` | [`dumpprivkeys`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L714) | None | None |
| `validateAddress()` | [`validateaddress`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L719) | `address*` | None |
| `getPubKeys()` | [`getpubkeys`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L727) | `address*`, `walletPath` | loaded wallet |
| `getBalance()` | [`getbalance`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L736) | `walletPath` | loaded wallet |
| `getAddressBalance()` | [`getaddressbalance`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L750) | `address*` | network |
| `getMerkle()` | [`getmerkle`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L764) | `txid*`, `height*` | network |
| `getServers()` | [`getservers`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L774) | None | network |
| `version()` | [`version`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L779) | None | None |
| `versionInfo()` | [`version_info`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L784) | None | None |
| `getMpk()` | [`getmpk`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L789) | `walletPath` | loaded wallet |
| `getMasterPrivate()` | [`getmasterprivate`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L794) | `password`, `walletPath` | loaded wallet, wallet password if encrypted |
| `convertXkey()` | [`convert_xkey`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L799) | `xkey*`, `xtype*` | None |
| `getSeed()` | [`getseed`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L812) | `password`, `walletPath` | loaded wallet, wallet password if encrypted |
| `importPrivkey()` | [`importprivkey`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L818) | `privkey*`, `password`, `walletPath` | loaded wallet, wallet password if encrypted |
| `sweep()` | [`sweep`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L850) | `privkey*`, `destination*`, `fee`, `feeRate`, `imax` | network |
| `signMessage()` | [`signmessage`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L875) | `address*`, `message*`, `password`, `walletPath` | loaded wallet, wallet password if encrypted |
| `verifyMessage()` | [`verifymessage`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L895) | `address*`, `signature*`, `message*` | None |
| `payTo()` | [`payto`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L929) | `destination*`, `amount*`, `fee`, `feeRate`, `fromAddr`, `fromCoins`, `changeAddr`, `unsigned`, `rbf`, `password`, `locktime`, `addTransaction`, `walletPath` | loaded wallet, wallet password if encrypted |
| `payToMany()` | [`paytomany`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L961) | `outputs*`, `fee`, `feeRate`, `fromAddr`, `fromCoins`, `changeAddr`, `unsigned`, `rbf`, `password`, `locktime`, `addTransaction`, `walletPath` | loaded wallet, wallet password if encrypted |
| `onchainCapitalGains()` | [`onchain_capital_gains`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1016) | `year`, `walletPath` | loaded wallet |
| `bumpFee()` | [`bumpfee`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1046) | `tx*`, `newFeeRate*`, `fromCoins`, `decreasePayment`, `password`, `unsigned`, `walletPath` | loaded wallet, wallet password if encrypted |
| `dsCancel()` | [`dscancel`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1072) | `tx*`, `newFeeRate*`, `password`, `unsigned`, `walletPath` | loaded wallet, wallet password if encrypted |
| `onchainHistory()` | [`onchain_history`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1092) | `showFiat`, `year`, `showAddresses`, `fromHeight`, `toHeight`, `walletPath` | loaded wallet |
| `lightningHistory()` | [`lightning_history`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1134) | `walletPath` | loaded wallet, Lightning wallet |
| `setLabel()` | [`setlabel`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1141) | `key*`, `label*`, `walletPath` | loaded wallet |
| `listContacts()` | [`listcontacts`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1152) | `walletPath` | loaded wallet |
| `getOpenAlias()` | [`getopenalias`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1157) | `key*`, `walletPath` | loaded wallet |
| `searchContacts()` | [`searchcontacts`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1170) | `query*`, `walletPath` | loaded wallet |
| `listAddresses()` | [`listaddresses`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1183) | `receiving`, `change`, `labels`, `frozen`, `unused`, `funded`, `balance`, `walletPath` | loaded wallet |
| `getTransaction()` | [`gettransaction`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1217) | `txid*`, `walletPath` | network |
| `encrypt()` | [`encrypt`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1236) | `pubkey*`, `message*` | None |
| `decrypt()` | [`decrypt`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1250) | `pubkey*`, `encrypted*`, `password`, `walletPath` | loaded wallet, wallet password if encrypted |
| `getRequest()` | [`get_request`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1264) | `requestId*`, `walletPath` | loaded wallet |
| `getInvoice()` | [`get_invoice`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1275) | `invoiceId*`, `walletPath` | loaded wallet |
| `listRequests()` | [`list_requests`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1300) | `pending`, `expired`, `paid`, `walletPath` | loaded wallet |
| `listInvoices()` | [`list_invoices`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1312) | `pending`, `expired`, `paid`, `walletPath` | loaded wallet |
| `createNewAddress()` | [`createnewaddress`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1324) | `walletPath` | loaded wallet |
| `changeGapLimit()` | [`changegaplimit`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1329) | `newLimit*`, `iKnowWhatImDoing`, `walletPath` | loaded wallet |
| `getMinAcceptableGap()` | [`getminacceptablegap`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1348) | `walletPath` | network, loaded wallet |
| `getUnusedAddress()` | [`getunusedaddress`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1359) | `walletPath` | loaded wallet |
| `addRequest()` | [`add_request`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1365) | `amount*`, `memo`, `expiry`, `lightning`, `force`, `walletPath` | loaded wallet |
| `addHoldInvoice()` | [`add_hold_invoice`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1393) | `paymentHash*`, `amount`, `memo`, `expiry`, `minFinalCltvExpiryDelta`, `walletPath` | network, loaded wallet, Lightning wallet |
| `settleHoldInvoice()` | [`settle_hold_invoice`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1446) | `preimage*`, `walletPath` | network, loaded wallet, Lightning wallet |
| `cancelHoldInvoice()` | [`cancel_hold_invoice`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1470) | `paymentHash*`, `walletPath` | network, loaded wallet, Lightning wallet |
| `checkHoldInvoice()` | [`check_hold_invoice`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1494) | `paymentHash*`, `walletPath` | network, loaded wallet, Lightning wallet |
| `exportLightningPreimage()` | [`export_lightning_preimage`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1538) | `paymentHash*`, `walletPath` | loaded wallet, Lightning wallet |
| `addTransaction()` | [`addtransaction`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1552) | `tx*`, `walletPath` | loaded wallet |
| `deleteRequest()` | [`delete_request`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1565) | `requestId*`, `walletPath` | loaded wallet |
| `deleteInvoice()` | [`delete_invoice`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1573) | `invoiceId*`, `walletPath` | loaded wallet |
| `clearRequests()` | [`clear_requests`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1581) | `walletPath` | loaded wallet |
| `clearInvoices()` | [`clear_invoices`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1587) | `walletPath` | loaded wallet |
| `notify()` | [`notify`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1593) | `address*`, `url*` | network |
| `isSynchronized()` | [`is_synchronized`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1610) | `walletPath` | network, loaded wallet |
| `waitForSync()` | [`wait_for_sync`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1615) | `walletPath` | network, loaded wallet |
| `getFeeRate()` | [`getfeerate`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1623) | None | network |
| `testInjectFeeEtas()` | [`test_inject_fee_etas`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1640) | `feeEst*` | network |
| `removeLocalTx()` | [`removelocaltx`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1663) | `txid*`, `walletPath` | loaded wallet |
| `getTxStatus()` | [`get_tx_status`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1678) | `txid*`, `walletPath` | network, loaded wallet |
| `help()` | [`help`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1691) | None | None |
| `addPeer()` | [`add_peer`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1698) | `connectionString*`, `timeout`, `gossip`, `walletPath` | network, loaded wallet, Lightning wallet |
| `gossipInfo()` | [`gossip_info`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1715) | `walletPath` | network, loaded wallet, Lightning wallet |
| `listPeers()` | [`list_peers`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1737) | `gossip`, `walletPath` | network, loaded wallet, Lightning wallet |
| `openChannel()` | [`open_channel`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1753) | `connectionString*`, `amount*`, `pushAmount`, `public`, `zeroconf`, `password`, `walletPath` | network, loaded wallet, wallet password if encrypted, Lightning wallet |
| `decodeInvoice()` | [`decode_invoice`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1777) | `invoice*` | None |
| `lnPay()` | [`lnpay`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1787) | `invoice*`, `timeout`, `maxCltv`, `maxFeeMsat`, `password`, `walletPath` | network, loaded wallet, wallet password if encrypted, Lightning wallet |
| `nodeId()` | [`nodeid`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1842) | `walletPath` | loaded wallet, Lightning wallet |
| `listChannels()` | [`list_channels`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1848) | `public`, `private`, `active`, `open`, `walletPath` | loaded wallet, Lightning wallet |
| `listChannelBackups()` | [`list_channel_backups`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1892) | `walletPath` | loaded wallet, Lightning wallet |
| `enableHtlcSettle()` | [`enable_htlc_settle`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1907) | `b*`, `walletPath` | network, loaded wallet, Lightning wallet |
| `clearLnBlacklist()` | [`clear_ln_blacklist`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1916) | None | network |
| `resetLiquidityHints()` | [`reset_liquidity_hints`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1921) | None | network |
| `closeChannel()` | [`close_channel`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1927) | `channelPoint*`, `force`, `password`, `walletPath` | network, loaded wallet, wallet password if encrypted, Lightning wallet |
| `deleteChannel()` | [`delete_channel`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1943) | `channelPoint*`, `password`, `walletPath` | loaded wallet, wallet password if encrypted, Lightning wallet |
| `deleteChannelBackup()` | [`delete_channel_backup`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1961) | `channelPoint*`, `password`, `walletPath` | loaded wallet, wallet password if encrypted, Lightning wallet |
| `requestForceClose()` | [`request_force_close`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1979) | `channelPoint*`, `connectionString`, `password`, `walletPath` | network, loaded wallet, wallet password if encrypted, Lightning wallet |
| `exportChannelBackup()` | [`export_channel_backup`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L1995) | `channelPoint*`, `password`, `walletPath` | loaded wallet, wallet password if encrypted, Lightning wallet |
| `importChannelBackup()` | [`import_channel_backup`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L2008) | `encrypted*`, `walletPath` | loaded wallet, Lightning wallet |
| `getChannelCtx()` | [`get_channel_ctx`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L2015) | `channelPoint*`, `password`, `iKnowWhatImDoing`, `walletPath` | network, loaded wallet, wallet password if encrypted, Lightning wallet |
| `listChannelHtlcs()` | [`list_channel_htlcs`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L2035) | `channelPoint*`, `password`, `walletPath` | network, loaded wallet, Lightning wallet |
| `rebalanceChannels()` | [`rebalance_channels`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L2065) | `fromScid*`, `destScid*`, `amount*`, `password`, `walletPath` | network, loaded wallet, wallet password if encrypted, Lightning wallet |
| `getSubmarineSwapProviders()` | [`get_submarine_swap_providers`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L2092) | `queryTime`, `walletPath` | network, loaded wallet, Lightning wallet |
| `normalSwap()` | [`normal_swap`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L2118) | `onchainAmount*`, `lightningAmount*`, `password`, `walletPath` | network, loaded wallet, wallet password if encrypted, Lightning wallet |
| `reverseSwap()` | [`reverse_swap`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L2166) | `lightningAmount*`, `onchainAmount*`, `prepayment`, `password`, `walletPath` | network, loaded wallet, wallet password if encrypted, Lightning wallet |
| `convertCurrency()` | [`convert_currency`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L2223) | `fromAmount`, `fromCcy`, `toCcy` | network |
| `sendOnionMessage()` | [`send_onion_message`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L2265) | `nodeIdOrBlindedPathHex*`, `message*`, `walletPath` | network, loaded wallet, Lightning wallet |
| `getBlindedPathVia()` | [`get_blinded_path_via`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/commands.py#L2296) | `nodeId*`, `dummyHops`, `walletPath` | network, loaded wallet, Lightning wallet |
| `ping()` | [`ping`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/daemon.py#L348) | None | None |
| `gui()` | [`gui`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/daemon.py#L351) | `configOptions*` | Running GUI with multi-window support |
| `runCmdline()` | [`run_cmdline`](https://github.com/spesmilo/electrum/blob/22074e98697dcbfd0503d066fbcb1c6c989bc461/electrum/daemon.py#L368) | `configOptions*` | None |

Original RPC parameter names are also accepted by the named methods. Unknown keys
are forwarded unchanged. Provide only one spelling per parameter; duplicate defined values are rejected.
Only top-level parameter names are mapped: nested JSON values keep their keys.
Required arguments, values, defaults and version-specific behavior are validated
by Electrum. The client never injects command defaults.

`walletPath` maps to `wallet_path`. For wallet commands, the Python decorator
resolves this path to the loaded wallet. Paths refer to the daemon's filesystem.
If omitted, Electrum chooses its configured default path and may report that the
wallet is not loaded.

## Parameter aliases

Original upstream spelling is always accepted. These aliases apply only to
methods whose signatures contain the corresponding parameter:

| JavaScript | Electrum |
| --- | --- |
| `addTransaction` | `addtransaction` |
| `changeAddr` | `change_addr` |
| `channelPoint` | `channel_point` |
| `configOptions` | `config_options` |
| `connectionString` | `connection_string` |
| `decreasePayment` | `decrease_payment` |
| `destScid` | `dest_scid` |
| `dummyHops` | `dummy_hops` |
| `encryptFile` | `encrypt_file` |
| `feeEst` | `fee_est` |
| `feeRate` | `feerate` |
| `fromAddr` | `from_addr` |
| `fromAmount` | `from_amount` |
| `fromCcy` | `from_ccy` |
| `fromCoins` | `from_coins` |
| `fromHeight` | `from_height` |
| `fromScid` | `from_scid` |
| `iKnowWhatImDoing` | `iknowwhatimdoing` |
| `ignoreWarnings` | `ignore_warnings` |
| `invoiceId` | `invoice_id` |
| `jsonTx` | `jsontx` |
| `lightningAmount` | `lightning_amount` |
| `maxCltv` | `max_cltv` |
| `maxFeeMsat` | `max_fee_msat` |
| `minFinalCltvExpiryDelta` | `min_final_cltv_expiry_delta` |
| `newFeeRate` | `new_fee_rate` |
| `newLimit` | `new_limit` |
| `newPassword` | `new_password` |
| `nodeId` | `node_id` |
| `nodeIdOrBlindedPathHex` | `node_id_or_blinded_path_hex` |
| `onchainAmount` | `onchain_amount` |
| `paymentHash` | `payment_hash` |
| `pushAmount` | `push_amount` |
| `queryTime` | `query_time` |
| `requestId` | `request_id` |
| `seedType` | `seed_type` |
| `showAddresses` | `show_addresses` |
| `showFiat` | `show_fiat` |
| `toCcy` | `to_ccy` |
| `toHeight` | `to_height` |
| `url` | `URL` |
| `walletPath` | `wallet_path` |

For `gui()` and `runCmdline()`, `configOptions` maps to `config_options`. Its
nested fields must use Electrum's original configuration/command keys, such as
`wallet_path` and `cmd`; the client does not rewrite them.

## Older versions

| Node.js method | Electrum RPC | Named parameters | Requirements |
| --- | --- | --- | --- |
| `getWatchtowerCtn()` | [`get_watchtower_ctn`](https://github.com/spesmilo/electrum/blob/810d934285fea0310dda47a235a8848c1a6c08e2/electrum/commands.py#L2100) | `channelPoint*`, `walletPath` | network, loaded wallet, Lightning wallet |
| `history()` | `history` | `year`, `showAddresses`, `showFiat`, `walletPath` | loaded wallet |

`getWatchtowerCtn()` returns the local watchtower's commitment transaction
number for a channel when the daemon registers that RPC. It is present in
[Electrum 4.8.2](https://github.com/spesmilo/electrum/tree/4.8.2) and in the
[previously inspected 4.8.2 snapshot](https://github.com/spesmilo/electrum/commit/810d934285fea0310dda47a235a8848c1a6c08e2).
The pinned master revision and the 4.9.0 tag omit it.

`history()` calls the legacy RPC directly. Recent Electrum versions expose
`onchainHistory()` and `lightningHistory()`. The client forwards whichever
method you call. The pinned daemon reports unregistered methods as HTTP 500.

## Differences between the inspected 4.8.2 and 4.9.0 revisions

Apart from the removed watchtower method, the core registrations, parameter
signatures and requirement flags are unchanged between the inspected revisions.
Some daemon-side behavior differs:

- `listChannels()` now includes `capacity` in each entry, and `active: true`
  excludes redeemed channels. The previous snapshot applied the opposite filter.
- `onchainHistory({ showAddresses: true })` no longer populates mined-height
  information for partial transaction inputs before exporting them.
- `addPeer()` now awaits peer initialization without its former explicit
  Lightning network timeout. In this snapshot, its RPC `timeout` parameter is
  still accepted and the method does not use it to bound initialization.
- `versionInfo()` adds `electrum.protocol_version` and `os.version`. It now
  delegates to a shared helper for dependency details, which can vary across
  versions and installations.

The HTTP authentication and JSON-RPC response handling moved into
`CommandsServer`; the full and minimal registration rules still apply.
