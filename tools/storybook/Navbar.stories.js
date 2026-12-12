import { header, script } from 'virtual:navbar';

function render(args) {
  const frame = document.createElement('iframe');
  frame.title = 'Tacit navbar';
  frame.style.cssText = 'display:block;width:100%;height:100vh;border:0';
  const values = JSON.stringify(args).replaceAll('<', '\\u003c');
  frame.srcdoc = header + '<script>const settings=' + values + ';\n' + script + '</script></body></html>';
  return frame;
}

export default {
  title: 'Navigation/Navbar',
  parameters: { layout: 'fullscreen' },
  render,
  args: { state: 'Connected', menu: 'Closed', section: 'Portfolio', walletLabel: 'Balance', activity: 'None', balance: '$4,387' },
  argTypes: {
    walletLabel: { control: 'select', options: ['Balance', 'Ethereum address', 'Tacit ID'] },
    activity: { control: 'select', options: ['None', 'History', 'Pending', 'Mixed'] },
    state: { control: 'select', options: ['Signed out', 'Locked', 'Connected', 'Loading', 'Unavailable', 'Empty', 'Masked'] },
    menu: { control: 'select', options: ['Closed', 'DeFi', 'Pay', 'More', 'Wallet', 'Activity'] },
    section: { control: 'select', options: ['None', 'Portfolio', '$TAC', 'DeFi', 'Pay', 'Bridge', 'Borrow', 'Rewards'] },
  },
};
export const Connected = {};
export const SignedOut = { args: { state: 'Signed out', section: 'None' } };
export const Locked = { args: { state: 'Locked' } };
export const Loading = { args: { state: 'Loading' } };
export const Unavailable = { args: { state: 'Unavailable' } };
export const ZeroBalance = { args: { state: 'Empty' } };
export const Masked = { args: { state: 'Masked' } };
export const WithActivity = { args: { activity: 'History', balance: '$123,456' } };
export const Wallet = { args: { menu: 'Wallet' } };
export const More = { args: { menu: 'More' } };
export const DeFi = { name: 'DeFi', args: { menu: 'DeFi', section: 'DeFi' } };
export const Pay = { args: { menu: 'Pay', section: 'Pay' } };
export const PendingActivity = { args: { activity: 'Pending' } };
export const ActivityDialog = { args: { activity: 'Mixed', menu: 'Activity' } };
export const EthereumAddress = { args: { walletLabel: 'Ethereum address', section: 'Borrow' } };
export const TacitID = { name: 'Tacit ID', args: { walletLabel: 'Tacit ID', section: 'Pay' } };
