import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../..', import.meta.url))

test('packs and installs the public ESM package without runtime dependencies', async (context) => {
  const directory = await mkdtemp(join(tmpdir(), 'electrum-wallet-api-node-'))
  context.after(() => rm(directory, { recursive: true, force: true }))

  const npm = (args, cwd) => execFileSync(process.execPath, [process.env.npm_execpath, ...args], {
    cwd, encoding: 'utf8'
  })
  const [pack] = JSON.parse(npm(['pack', '--json', '--pack-destination', directory], root))
  const files = pack.files.map(({ path }) => path)
  assert.deepEqual(files.filter((path) => !path.startsWith('src/')).sort(), [
    'ADVANCED_USAGE.md', 'DEVELOPMENT.md', 'LICENSE', 'README.md', 'RPC_METHODS.md', 'TYPESCRIPT.md', 'package.json'
  ])
  assert.ok(files.includes('src/index.js'))
  assert.ok(files.includes('src/index.d.ts'))

  await writeFile(join(directory, 'package.json'), '{}\n')
  npm([
    'install', '--offline', '--ignore-scripts', '--omit=dev', '--no-audit', '--no-fund',
    join(directory, pack.filename)
  ], directory)

  const installed = JSON.parse(npm(['ls', '--all', '--omit=dev', '--json'], directory))
  assert.deepEqual(Object.keys(installed.dependencies), ['electrum-wallet-api-node'])
  assert.equal(installed.dependencies['electrum-wallet-api-node'].dependencies, undefined)

  execFileSync(process.execPath, ['--input-type=module', '--eval', `
    import assert from 'node:assert/strict'
    import ElectrumDefault, { ElectrumClient, ElectrumRpcError } from 'electrum-wallet-api-node'

    assert.equal(ElectrumDefault, ElectrumClient)
    assert.equal(typeof ElectrumRpcError, 'function')
    const client = new ElectrumClient({
      url: 'http://127.0.0.1:7777', username: 'rpc-user', password: 'rpc-password'
    })
    assert.equal(typeof client.ping, 'function')
    assert.equal(typeof client.request, 'function')
  `], { cwd: directory, stdio: 'inherit' })
})
