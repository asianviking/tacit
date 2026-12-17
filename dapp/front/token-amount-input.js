// Action card fields use the front page's escaping html tag. The picker is a
// rendered slot so each flow keeps its own asset list and accessible label.
export const HX_PLACE = { wallet: 'Wallet', private: 'Private', bitcoin: 'Bitcoin' };

// The shared mask in swap/card.css uses swap/private.svg and follows the label color.
export function PrivateIcon(html) {
  return html`<span class="lock" aria-hidden="true"></span>`;
}

export function placeLabel(html, place) {
  const mark = place === 'private' ? PrivateIcon(html)
    : place === 'wallet' ? html`<svg class="pl" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 4.2h9.6a1.4 1.4 0 0 1 1.4 1.4v6.6a1.4 1.4 0 0 1-1.4 1.4H3.9a1.4 1.4 0 0 1-1.4-1.4V3.6a1.4 1.4 0 0 1 1.4-1.4h7.5" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="10.6" cy="9" r=".95" fill="currentColor"/></svg>`
    : place === 'bitcoin' ? html`<svg class="tk xs" aria-hidden="true"><use href="#c-btc"/></svg>` : '';
  return html`${mark}${HX_PLACE[place]}`;
}

export function cardField(html, { label, place, where, main, side, footer }) {
  const priv = place === 'private' ? ' priv' : '';
  const at = place ? placeLabel(html, place) : where;
  return html`<div class="f${priv}"><div class="fh"><span>${label}</span>${at ? html`<span class="where${priv}">${at}</span>` : ''}</div><div class="fm">${main}${side}</div>${footer}</div>`;
}

// hxSub and hxBalPaint update the footer without replacing the focused input.
export function TokenAmountInput(html, { label, place, amount = '', inputLabel, token, message, balanceOnly, extra }) {
  const main = message ? html`<span class="say">${message}</span>`
    : html`<input class="amt" id="hx-amt" inputmode="decimal" placeholder="0" autocomplete="off" data-lpignore="true" data-1p-ignore data-bwignore="true" data-form-type="other" spellcheck="false" aria-label="${inputLabel}" value="${amount}">`;
  const footer = html`<div class="ff"><span class="num"${balanceOnly ? '' : html` id="hx-sub"`}></span><span id="hx-bal"></span></div>${extra}`;
  return cardField(html, { label, place, main, side: token, footer });
}
