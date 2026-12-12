import { resolve } from 'node:path';
import { readFileSync } from 'node:fs';

function navbar() {
  return {
    name: 'tacit-navbar',
    resolveId(id) {
      if (id === 'virtual:navbar') return '\0' + id;
    },
    load(id) {
      if (id !== '\0virtual:navbar') return;
      const read = file => {
        this.addWatchFile(resolve(file));
        return readFileSync(file, 'utf8');
      };
      const page = read('../../dapp/index.html');
      const chrome = read('../../dapp/chrome.js');
      const front = read('../../dapp/front/main.js');
      const sheets = read('../../dapp/front/sheets.js');
      const dialog = page.match(/<dialog [^>]*id="sheet-act"[\s\S]*?<\/dialog>/)[0];
      const activity = [
        front.match(/const escMap =[\s\S]*?(?=const viewAddr)/)[0],
        front.match(/const clock =[\s\S]*?const stepLi =.*;/)[0],
        sheets.match(/function jobSteps[\s\S]*?(?=const LEGACY_SHEET)/)[0],
        read('activity.js'),
      ].join('\n');
      const markup = page.match(/<svg width="0"[\s\S]*?<\/header>/)[0];
      const header = '<!doctype html><html><head>' + page.match(/<style>[\s\S]*?<\/style>/g).join('\n') +
        '</head><body>' + markup + '</div>' + dialog;
      const nav = chrome.match(/^[\s\S]*?\n\}\)\(\);/)[0];
      const account = front.match(/var ACM =[\s\S]*?(?=function lockWallet)/)[0];
      const events = front.slice(front.indexOf("document.addEventListener('click'", front.indexOf("$('#acct-pop').onclick")), front.indexOf("$('#hold-tot').onclick"));
      const script = nav + '\n' + read('fixture.js').replace('/* account-menu */', () => account + events) + '\n{\n' + activity + '\n}';
      return 'export const header=' + JSON.stringify(header) + ',script=' + JSON.stringify(script);
    },
  };
}

export default {
  framework: '@storybook/html-vite',
  stories: ['../*.stories.js'],
  staticDirs: ['fonts', 'icons'].map(name => ({ from: '../../../dapp/' + name, to: '/' + name })),
  viteFinal(config) {
    config.plugins.push(navbar());
    return config;
  },
};
