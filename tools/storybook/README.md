# Navbar review

From the repository root, run these commands after installing the app dependencies.

```sh
npm --prefix tools/storybook ci
npm run storybook
```

Open [Navbar](http://127.0.0.1:6006/?path=/story/navigation-navbar--connected). Use Controls to change the wallet state, open menu, active section, activity indicator and sample balance. Resize the canvas to check tablet and phone layouts. The avatar and balances are simulated. Navigation and account actions are disabled. Open Activity from the navbar in With Activity or Pending Activity, or select Activity Dialog for a mixed history. Clear finished changes only the fixture. Downloads and notifications are disabled.

The preview uses the generated header from `dapp/index.html`, the menu handlers from `dapp/chrome.js` and the account menu logic from `dapp/front/main.js`. Run `npm run build` after editing shared CSS or the header generator so the embedded styles and markup stay current.

With Storybook running, run `npm --prefix tools/storybook run check` in another terminal. The check uses local Chrome and the root Playwright dependency. Run `npm --prefix tools/storybook run build` for a static preview.
