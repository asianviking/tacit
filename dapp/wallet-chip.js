const MASK_KEY = 'tacit-wallet-mask-v1';
const accounts = new WeakMap();
const normalize = value => value?.replace(/^0x/i, '').toLowerCase();

export function avatarSeed(pubHex, address) {
  const eth = normalize(address);
  const id = /^[0-9a-f]{40}$/.test(eth) ? eth : normalize(pubHex);
  return id ? '0x' + id : null;
}

export function walletMasked(identity) {
  try {
    const saved = sessionStorage.getItem(MASK_KEY);
    if (!saved || !identity) return false;
    const id = normalize(identity);
    if (saved.split(':').some(value => normalize(value) === id)) return true;
    if (id.length === 40 && !saved.includes(':')) {
      const prior = JSON.parse(localStorage.getItem('tacit-eth-identity:mainnet'));
      return normalize(prior?.pubkey) === normalize(saved) && normalize(prior?.address) === id;
    }
  } catch {}
  return false;
}

export function setWalletMasked(pub, masked, address) {
  try {
    if (!masked || !pub) return sessionStorage.removeItem(MASK_KEY);
    const seed = normalize(avatarSeed(pub, address));
    sessionStorage.setItem(MASK_KEY, seed === normalize(pub) ? pub : pub + ':' + seed);
  } catch {}
}

export async function paintWalletChip(chip, identity, address) {
  if (!chip) return;
  const masked = walletMasked(identity);
  const seed = masked ? 'masked' : avatarSeed(identity, address);
  if (accounts.get(chip) === seed) return;
  accounts.set(chip, seed);
  chip.querySelector('.account-avatar')?.remove();
  chip.toggleAttribute('data-masked', masked);
  if (!seed) return;
  try {
    const { walletAvatarSrc, maskedAvatarSeed } = await import('/wallet-avatar.js?cb=ae13a909');
    if (accounts.get(chip) !== seed) return;
    const avatar = new Image(24, 24);
    avatar.className = 'account-avatar';
    avatar.alt = '';
    avatar.src = walletAvatarSrc(masked ? maskedAvatarSeed : seed);
    chip.append(avatar);
  } catch {
    if (accounts.get(chip) === seed) accounts.delete(chip);
  }
}
