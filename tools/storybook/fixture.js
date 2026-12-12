const { state, menu, balance, activity, section, walletLabel } = settings;
const $ = selector => document.querySelector(selector);
const signedIn = !['Signed out', 'Locked'].includes(state);
const masked = state === 'Masked';
const S = { key: signedIn && { tacit: 'tacit1qexample123456789abcdef' } };
const short = value => value.slice(0, 8) + '…' + value.slice(-6);
const amount = { Loading: '-', Unavailable: '-', Empty: '$0', Masked: '****' }[state] || balance;
/* account-menu */
document.documentElement.toggleAttribute('data-wallet-masked', masked);
$('#wallet-label').textContent = signedIn ? short(S.key.tacit) : state === 'Locked' ? 'Open wallet' : 'Sign in';
if (signedIn) {
  const avatar = color => 'data:image/svg+xml,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8"><rect width="8" height="8" fill="' + color +
    '"/><path fill="#24242a" d="M2 3h1v1H2zM5 3h1v1H5zM3 5h2v1H3z"/></svg>');
  $('#wallet-avatar').src = avatar('#f2b0ce');
  $('#wallet-avatar-placeholder').src = avatar('#888');
  $('#wallet').setAttribute('aria-haspopup', 'menu');
  $('.wallet-amount').textContent = amount;
  $('#hold-tot').hidden = amount === '-' || amount === '$0';
  $('#hold-tot b').textContent = amount;
  if (!masked && walletLabel !== 'Balance') {
    const image = $('#wallet-avatar');
    image.className = 'account-avatar';
    image.removeAttribute('id');
    image.alt = '';
    $('#wallet').append(image);
    $('#wallet-label').textContent = walletLabel === 'Tacit ID' ? short(S.key.tacit) : '0xabcd…1234';
    $('#hold-tot').hidden = true;
  }
}
for (const el of document.querySelectorAll('.sn > a, .sn-earn summary')) {
  if (el.textContent.trim() === section) {
    if (el.matches('summary')) el.classList.add('here');
    else el.setAttribute('aria-current', 'page');
  }
}
document.addEventListener('click', e => {
  if (e.target.closest('a')) e.preventDefault();
  if (e.target.closest('[data-acct]')) acctMenu(false);
});
$('#wallet').onclick = e => acctMenu(!ACM.open, !e.detail);
if (menu === 'Wallet') acctMenu(true);
else if (menu !== 'Closed' && menu !== 'Activity') $({ More: '.sm', DeFi: '.sn-earn', Pay: '.sn-pay' }[menu]).open = true;
