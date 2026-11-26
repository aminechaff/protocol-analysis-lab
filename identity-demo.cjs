'use strict';

// Profils inventés ; aucune lecture de l'identité réelle de la machine.
const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');

function fingerprint(readIdentity) {
  const value = readIdentity();
  if (typeof value !== 'string' || !value.trim()) {
    throw new Error('Identité manquante');
  }
  return createHash('sha256')
    .update('synthetic-lab:' + value.trim().toLowerCase())
    .digest('hex');
}

const profileA = () => 'fictional-installation-a';
const profileB = () => 'fictional-installation-b';
assert.equal(fingerprint(profileA), fingerprint(profileA));
assert.equal(fingerprint(profileA), fingerprint(() => ' FICTIONAL-INSTALLATION-A '));
assert.notEqual(fingerprint(profileA), fingerprint(profileB));
assert.throws(() => fingerprint(() => ''), /manquante/);
assert.throws(() => fingerprint(() => null), /manquante/);
console.log('OK : stabilité, normalisation, séparation des profils et valeur absente.');
