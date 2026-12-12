import { test } from 'node:test';
import assert from 'node:assert/strict';
import { avatarSeed, setWalletMasked, walletMasked } from '../dapp/wallet-chip.js';

const pub = '02' + '12'.repeat(32);
const address = '0x' + 'ab'.repeat(20);

test('a linked Ethereum login shares its avatar across address formats', () => {
  assert.equal(avatarSeed(pub, address), avatarSeed(address));
  assert.equal(avatarSeed(pub, address.slice(2).toUpperCase()), avatarSeed(address));
  assert.notEqual(avatarSeed(pub, address), avatarSeed('0x' + 'cd'.repeat(20)));
});

test('other sign-in methods use the Tacit public key and clear it on logout', () => {
  assert.equal(avatarSeed(pub), '0x' + pub);
  assert.equal(avatarSeed(pub, 'bc1qexample'), avatarSeed('0x' + pub));
  assert.equal(avatarSeed(undefined, undefined), null);
});

test('masking follows only the linked account, including key-only sessions', t => {
  for (const name of ['sessionStorage', 'localStorage']) {
    const original = Object.getOwnPropertyDescriptor(globalThis, name);
    const data = new Map();
    Object.defineProperty(globalThis, name, { configurable: true, value: {
      getItem: key => data.get(key) ?? null,
      setItem: (key, value) => data.set(key, value),
      removeItem: key => data.delete(key),
    } });
    t.after(() => original ? Object.defineProperty(globalThis, name, original) : delete globalThis[name]);
  }
  setWalletMasked(pub, true, address);
  assert.ok(walletMasked(pub));
  assert.ok(walletMasked(address.toUpperCase()));
  assert.equal(walletMasked('0x' + 'cd'.repeat(20)), false);
  setWalletMasked(pub, false);
  assert.equal(walletMasked(address), false);
  setWalletMasked(pub, true);
  const link = pubkey => localStorage.setItem('tacit-eth-identity:mainnet', JSON.stringify({ pubkey, address }));
  link('03' + pub.slice(2));
  assert.equal(walletMasked(address), false);
  link(pub);
  assert.ok(walletMasked(address));
});
