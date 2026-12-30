import test from 'node:test'
import assert from 'node:assert/strict'
import { screen } from '../netlify/functions/reel.mjs'

const url = 'https://couturehouse.co/screen/' + 'a'.repeat(40) + '.mp4'
const read = async () => new Uint8Array([0, 1, 2, 3]).buffer
const now = Date.parse('2027-01-02T03:00:00Z')
test('screeners reject unknown, missing, oversized and expired files or writes', async () => {
  const noRead = () => assert.fail('Unexpected storage access')
  assert.equal((await screen(new Request(url + '/extra'), noRead, now)).status, 404)
  assert.equal((await screen(new Request(url), noRead, Date.parse('2027-02-01T05:00:00Z'))).status, 404)
  assert.equal((await screen(new Request(url, { method: 'POST' }), noRead, now)).status, 405)
  for (const item of [null, {byteLength: 4000001}]) {
    assert.equal((await screen(new Request(url), async () => item, now)).status, 404)
  }
})
test('private full playback, HEAD and byte ranges work with seeking', async () => {
  const head = await screen(new Request(url, {method:'HEAD'}), read, now)
  assert.equal(head.body, null)
  assert.equal(head.headers.get('Content-Length'), '4')
  assert.match(head.headers.get('Cache-Control'), /no-store/)
  assert.match(head.headers.get('X-Robots-Tag'), /noindex/)
  for (const [part, result] of [['', [0,1,2,3]], ['0-1',[0,1]], ['2-',[2,3]], ['-1',[3]], ['3-15',[3]]]) {
    const res = await screen(new Request(url, { headers: part ? {range:'bytes='+part} : {} }), read, now)
    assert.equal(res.status, part ? 206 : 200)
    assert.deepEqual([...new Uint8Array(await res.arrayBuffer())], result)
  }
  for (const part of ['5-','2-1','-','-0','0-1,3-4']) {
    assert.equal((await screen(new Request(url, {headers:{range:'bytes='+part}}), read, now)).status, 416)
  }
})
