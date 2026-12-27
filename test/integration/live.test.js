import assert from 'node:assert/strict'
import test from 'node:test'
import { ElectrumClient, ElectrumHttpError, ElectrumRpcError } from 'electrum-wallet-api-node'

const { ELECTRUM_RPC_URL, ELECTRUM_RPC_USERNAME, ELECTRUM_RPC_PASSWORD } = process.env

test('live Electrum daemon RPC integration', {
  skip: ELECTRUM_RPC_URL === undefined && 'Set ELECTRUM_RPC_URL to run live integration tests'
}, async (context) => {
  assert.ok(ELECTRUM_RPC_USERNAME, 'ELECTRUM_RPC_USERNAME is required when ELECTRUM_RPC_URL is set')
  assert.ok(ELECTRUM_RPC_PASSWORD, 'ELECTRUM_RPC_PASSWORD is required when ELECTRUM_RPC_URL is set')
  const options = {
    url: ELECTRUM_RPC_URL,
    username: ELECTRUM_RPC_USERNAME,
    password: ELECTRUM_RPC_PASSWORD,
    timeout: 10000
  }
  const client = new ElectrumClient(options)

  await context.test('authenticates and returns read-only daemon results', async () => {
    const [ping, info, version, wallets] = await Promise.all([
      client.ping(), client.getInfo(), client.version(), client.listWallets()
    ])

    assert.equal(ping, true)
    assert.equal(typeof version, 'string')
    assert.ok(version.length > 0)
    assert.equal(info.version, version)
    assert.ok(Array.isArray(wallets))
  })

  await context.test('rejects invalid Basic Auth credentials', async () => {
    const unauthorized = new ElectrumClient({ ...options, password: `${options.password}-invalid` })
    await assert.rejects(unauthorized.ping(), (error) => {
      assert.ok(error instanceof ElectrumHttpError)
      // Some HTTP gateways report failed authentication as 401. Electrum returns 403.
      assert.ok(error.status === 401 || error.status === 403)
      assert.equal(error.method, 'ping')
      return true
    })
  })

  await context.test('reports a rejected read-only RPC as an ElectrumRpcError', async () => {
    await assert.rejects(client.version({ unexpected_parameter: true }), (error) => {
      assert.ok(error instanceof ElectrumRpcError)
      assert.equal(error.method, 'version')
      assert.equal(error.code, 2)
      assert.equal(error.response.error, error.rpcError)
      return true
    })
  })
})
