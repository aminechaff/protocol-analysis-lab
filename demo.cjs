'use strict';

// Exemple synthétique indépendant du protocole étudié. Aucun accès réseau.
const assert = require('node:assert/strict');

function encode(text) {
  const body = Buffer.from(text, 'utf8');
  if (body.length > 1024) throw new Error('Message trop long');
  const header = Buffer.alloc(2);
  header.writeUInt16BE(body.length);
  return Buffer.concat([header, body]);
}

class Assembler {
  constructor() { this.pending = Buffer.alloc(0); }
  feed(chunk) {
    this.pending = Buffer.concat([this.pending, chunk]);
    const messages = [];
    while (this.pending.length >= 2) {
      const size = this.pending.readUInt16BE();
      if (size > 1024) throw new Error('Longueur invalide');
      if (this.pending.length < size + 2) break;
      messages.push(this.pending.subarray(2, size + 2).toString('utf8'));
      this.pending = this.pending.subarray(size + 2);
    }
    return messages;
  }
  finish() {
    if (this.pending.length) throw new Error('Message incomplet');
  }
}

const stream = Buffer.concat([encode('request:status'), encode('response:ready')]);
for (let cut = 0; cut <= stream.length; cut++) {
  const parser = new Assembler();
  assert.deepEqual([
    ...parser.feed(stream.subarray(0, cut)),
    ...parser.feed(stream.subarray(cut)),
  ], ['request:status', 'response:ready']);
  parser.finish();
}
const truncated = new Assembler();
truncated.feed(stream.subarray(0, 3));
assert.throws(() => truncated.finish(), /incomplet/);
assert.throws(() => new Assembler().feed(Buffer.from([255, 255])), /invalide/);
console.log('OK : fragmentation, regroupement, troncature et longueur invalide.');
