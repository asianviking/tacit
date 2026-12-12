import { pfpSrc } from '/pfp.js?cb=2d28dd31';
import { invaderSvg } from '/prove/invader.js?cb=e8a5ec59';

export const maskedAvatarSeed = 0x7461636974n; // "tacit"
export const walletAvatarSrc = (seed) => (typeof seed === 'string' && seed.length === 42 && pfpSrc(seed)) || `data:image/svg+xml;base64,${btoa(invaderSvg(seed, 64))}`;
