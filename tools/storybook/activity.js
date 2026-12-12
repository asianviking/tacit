const now = Date.now();
const pending = [
  { id: 'bridge', kind: 'fast', label: 'Bridge 250 TAC', status: 'pending', at: now - 83000,
    fa: 1, title: 'Bitcoin lock confirmed', note: 'Waiting for the pool lock' },
  { id: 'send', kind: 'chain', label: 'Send 12 TAC', status: 'pending', at: now - 16000 },
];
const history = [
  { id: 'received', kind: 'chain', label: 'Receive 80 TAC', status: 'settled', recv: true, height: 31821, at: now - 360000 },
  { id: 'failed', kind: 'chain', label: 'Send 25 TAC', status: 'failed', err: 'Insufficient balance.', at: now - 1200000 },
];
const dialog = $('#sheet-act');
const mode = menu === 'Activity' && activity === 'None' ? 'Mixed' : activity;
const ACT = { items: { None: [], History: history, Pending: pending, Mixed: [...pending, ...history] }[mode] };
const listed = () => ACT.items;
const ended = item => item.status !== 'pending';
const actDone = ended, activityHistory = items => items;
const actBridge = () => null, paceOf = () => null, otherKey = () => false;
const keep = (_, render) => render();
const store = { get: () => false }, NOTIFY_KEY = '', RUNS = [], lastEnd = () => {}, actSave = () => {};

function paintAct() {
  const live = ACT.items.filter(item => !ended(item)).length;
  const button = $('#act'), count = $('#act-n');
  button.hidden = !ACT.items.length;
  button.classList.toggle('busy', live > 0);
  button.setAttribute('aria-label', live ? 'Activity, ' + live + ' in progress' : 'Activity');
  count.hidden = !live;
  count.textContent = live || '';
  if (dialog.open) {
    renderAct();
    for (const el of dialog.querySelectorAll('#act-notify, #act-save')) {
      el.disabled = true;
      el.title = 'Unavailable in Storybook';
    }
  }
}

$('#act').onclick = () => {
  dialog.showModal();
  paintAct();
};
dialog.querySelector('[data-close]').onclick = () => dialog.close();
dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
paintAct();
if (menu === 'Activity') $('#act').click();
