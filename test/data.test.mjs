import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const fixture = new URL('../data/workshop.json', import.meta.url)

test('合成记录保留工位所需的设备与关联事实', async () => {
    const d = JSON.parse(await readFile(fixture, 'utf8'))
    const [a,b,c] = d.announcements
    assert.equal(a.service, b.service)
    assert.equal(a.addr, b.addr)
    assert.notEqual(a.link, b.link)
    assert.equal(c.ttl, 0)
    for (const frame of d.datagrams) {
      const bytes = Buffer.from(frame.hex, 'hex')
      assert.equal(bytes.readUInt16BE(4), 1)
      assert.equal(bytes.readUInt16BE(bytes.length - 2), 1)
    }
})
