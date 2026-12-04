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
    for (const frame of d.datagrams.filter(entry => entry.kind === 'query')) {
      const bytes = Buffer.from(frame.hex, 'hex')
      assert.equal(bytes.readUInt16BE(4), 1)
      assert.equal(bytes.readUInt16BE(bytes.length - 2), 1)
    }
    const replies = d.datagrams.filter(entry => entry.kind === 'answer')
    assert.equal(replies.length, 3)
    for (const frame of replies) {
      const bytes = Buffer.from(frame.hex, 'hex')
      assert.equal(bytes.readUInt16BE(2), 0x8400)
      assert.equal(bytes.readUInt16BE(6), 1)
      assert.equal(bytes.readUInt16BE(10), 3)
      assert(bytes.includes(Buffer.from([0xc0,0x0c])))
    }
})
