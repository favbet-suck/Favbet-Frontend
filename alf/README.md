# Alf frontend mono repository

## Setup project

- clone
- yarn
- cd packages/\${folder}
- yarn start

## Serve partner locally in production mode

After installing dependencies (yarn):

- cd packages/\${folder}
- yarn build
- yarn serve

## Environment Variables

- `TURN_ANALYTIC_LIBS_ON` | (for `development`-mode only) On `true`, it inserts following analytic-related
  libs: `googletagmanager`, `hotjar` & `newrelic` into `<head>` tag.

## Git flow

### Branches

- `devel` | its main development branch in default flow all code across mr come here.
- `rc, rc-*` | its release branch for 1 or more projects (if need general release). Rc created from `devel` in moment
  when need freeze general code and regress and fix only release. If need fix for `rc` branch - need create branch
  from `rc` and mr into `rc`, after release all `rc` code will be merged in general `devel` branch.
- Merge conflicts in release branches:

  1. Create 3rd branch from target branch.
  2. Merge conflicted branch in 3rd branch.
  3. Merge request without conflict on target branch.

- `master-ua, master-*` | its production code branch, all partner with live prod have actual currect production code
  here. If need hotfix to prod, need create branch from `master-*` and after testing MR and deploy form `master-*`

### Commits

- commits messsage must have info about what, why (Task number or other text) and (where doing optional).
  Examples:

```
UA-1509: [Favorit][SEO] URL slots Optimization
BY-81 Player can see additional details of document status
BY-139 fix cybersport config fallbacks
```

### Deploy

- `dev` env can be deployed from any branch
- `prev` env can be deployed from any branch
- `stg` env can be deploy via tag from any branch
- `prod` env can be deployed from `rc-` or `master-` branch


## File import/export

- All exports must be named.

- Main export name should match folder's name.

```jsx
// components/Button/index.js
export const Button = () => <button>Button</button>;
```

- Multi-export files such as `utils` or `constants` can have no main export.

```js
// constants/index.js
export const a = {
  a: 1,
  b: 2
};

export const b = {
  a1: 3,
  b2: 4
};
```

- Named utility files should still follow main naming rule.

```js
// utils/calcSomething/index.js
export const calcSomething = (a, b) => a + Math.pow(b, 2);
```

- File should export only 'public' entities, every inner variable, which is not part of interface, should remain 'private' and not exported. An exception could be made for the purpose of unit testing.

```js
// utils/geometricMean/index.js
const factorial = (n) => (n <= 1 ? 1 : n * factorial(n - 1));

export const geometricMean = (n) => Math.pow(factorial(n), 1 / n);
```

```js
// utils/index.js
const calculateEntropy = () => Math.random();

export const getResponseResult = () => calculateEntropy() > 0.5;
```

- Reexports are only allowed on package root level (like `i18n/src/index.js`). There are a few exceptions which cannot be formalized until circular dependencies problem is solved.

- A Component that is consumed by `loadable` must have default export since loadable can't guess named export.

```js
// index.js
export const Details = lazyComponent(() => import('./Details'));

// Details.js
export default Details;
```

## File/folder naming

- All components named as Upper CamelCase: `BetslipButton`, `SportLine`, `Button`
- All else (func, hooks, consts) naming from Lower camelCase: `calcSomething`, `reducers`
- Component folder content without Loadable wrapper
  ```
  index.js => component content (Button/index.js)
  index.module.css => css content
  index.test.js => test content
  ```
- Component content with Loadable wrapper
  ```
  index.js => loadable wrapper (Button/index.js)
  FileName.js => component content (Button/Button.js)
  index.module.css => css content
  index.test.js => test content
  ```
- If inside some folder the necessary utilities or other components (which only have and will have relations to it), we
  arrange them according to the same rule as in
  src `hooks / hook / index.js`,`components / Component / index.js`, `utils / a / index.js`,
- i am always need create folder for all files?, YES. `componentsMap/index.js | constants/index.js` must have self
  folder too.

## libs/(package) structure

```
src/

  components/ - all component for use in CMS (when need reusable subcomponent use ../common folder).
    Or if this package will be used as lib, you can provide here main exported functions (like in @forms, @uikit),
    they don't used directly from CMS, but has list of exported component for use in other packages

    Betslip/index.js

  common/ - all other components
    Button/index.js

  wrappers/ - components with logic for all page (@TODO wrappers logic link)
   BetSlipLoadWrapper/index.js

  constants/index.js - all constants for export and use in this package

  hooks/ - util hooks for reusable something (context selectors must be in ../store)
    hookA/ - folder with index.js hook index.test.js for tests

  store/ - this store placed on top level to use in any place of App
    actions - folder with index.js actions index.test.js for tests
    mocks - folder with index.js mocks, or *.js files if many mocks
    reducers - folder with index.js reducers index.test.js for tests
    normalize - folder with index.js normalize index.test.js for tests
    selectors - folder with index.js selectors index.test.js for tests
    context - folder with index.js context index.test.js for tests

    IF NEED 2 OR MORE STORES IN LIB (its exception):
    store/
      storeA/
        actions/
        ...
      storeB/
        actions/

  api/ - all api logic for reusable in actions
    /timeZones/index.js

  utils/ - utils functions for reusable
    utilA/ folder with index.js util & index.test.js for tests
    utilB/ folder with index.js util & index.test.js for tests

  index.js - reexport file, for `import { Any } from @namespace/{package}`
    export { default as Button } from './components/Button';
    export { default as calcSomething } from './utils/calcSomething';

packages.json - all dependencies must be setted as peerDependencies
```

## Start project errors

- If you have `SyntaxError` error and `node_modules` is installed correctly: check, please, if you have added the path
  to packages you are using for Babel in file `alf\config-overrides.js`

## Media rules

We agreed upon using mobile first approach for all css markup of any width `up to 1024px`

If you need to make desktop look different with any width `over 1024px`
you can use the following rule:

`@media (--desktop) {}`

built result

`@media (min-width: 1024px) {}`

In case your design needs are not covered by the above media query there are a number of other media rules that we
support that are to be used only for certain edge cases

For particularly tiny phones there's `--mobileS` variable which is used for any width up to `375px` for `full hd`
screens and bigger starting with `1920px` width there's `--desktopXL` variable

For full list of available media rules check `mediaRules.css`

## Translations

### When you want to add new translation key

Try to pass `string` to function `t()` to simplify [control over used
translation keys in project](rules/), so we can determine which are used in CMS,
and remove redundant to decrease size of downloaded content.

### Check translates diff

Use this util https://ipostol.github.io/translates/

check diff between master and rc for get only actual json for translate

## CMS

- `REACT_APP_IS_CMS_DISABLED`: add this to env file to disable all CMS configs
- `REACT_APP_CMS_PRIORITY_FALLBACKS`: add this to env file to disable specified configs,
  e.g. `REACT_APP_CMS_PRIORITY_FALLBACKS=/sports,/casino`

## Mock backend

- Add

`MOCK_PROXY_TARGET=http://127.0.0.1:5000 MOCK_TARGET_SOCKET=ws://127.0.0.1:5001 IS_MOCK_BACKEND_ENABLED=true`

To .env.development file to enable proxying to mock backend server

- Go to alf/mock-backend
- `yarn && yarn start`

## Husky

#### Commands:

- `yarn husky-i`: husky install.
- `yarn husky-comm-msgs`: creates hook for linting commit messages.
- `yarn husky-lint`: creates hook for launching tests and eslint checks before commiting.

#### Commit messages format: `{JIRA-task}: commit message`

#### Jira task number have to be in upper case:

- e.g. fep-666 - bad.
- e.g. FEP-666 - good

Example: `FEP-666: some useful information`

If you want skip pre-commit (lint, test) write: `--no-verify`

Example: `git commit -m "message" --no-verify`

## htmlConfig

#### colorSchemes

- `colorSchemes: {light:"#fff", dark:"#000"} || null`: configuration of schemes for partner

* if null - #fff color will be set for body background
* if dark and light schemes set - script will check user scheme in localStorage.get("COLOR_SCHEME") and check media rule (prefers-color-scheme: dark). Then decide what scheme to use: userSetScheme || mediaRuleScheme
* if only 1 scheme set - this scheme will be used.

## Getting settings from otherSettings

To get settings, you need to use a hook that will return settings that will not have default values for internal settings.

Example:

```js
const useGetVirtualSportsSettings = () => {
  const otherSettings = useOtherSettings();
  return get(otherSettings, 'virtualSportsSettings', {});
};
```

Default values for internal settings can be set already after receiving the required setting from the hook.

Example:

```js
const { defaultFeed, segmentedFeeds = [] } = useGetVirtualSportsSettings();
```

## Adding data-roles for new features

When you create new features, you need to add data-role for the main components to them. This is necessary for the convenience of finding elements on the page for both dev and qa.

Use in name of the data-role the title of block where you add it, so that it's clear for which element it belongs.

Example:

```jsx
<img
  src={promoImage}
  className={styles.promoImage}
  alt="promoImage"
  data-role="promotions-item-image"
/>
```

or

```jsx
<Box
  className={styles.promotionsItemTag}
  key={tag}
  align="center"
  data-role={'promotions-item-tag-${tag}'}
/>
```

## Lighthouse server

Various CI statistics and info.

https://lighthouse.betinvest.me/app/projects/lighthouse-alf/dashboard

## Local storage option

THEME_FOR_TESTING: installs another theme, the name of the theme must be specified;

## CLSX

[`clsx` usage](https://www.npmjs.com/package/clsx)

When you need to provide more than one class name to an element avoid using plain concatenation, use `clsx` utility instead. It can handle conditions and even some more complex cases. Also, it prevents unwanted values to leak into DOM, like `undefined`, `null` or `false` and makes DOM look prettier which is convenient for debugging.

Its usage is quite simple - just pass it an array or coma-separated list of class names or expressions, and it will filter falsy values and concat the result. Refer to [docs](https://www.npmjs.com/package/clsx) for more info - it's not much.

Example:

```jsx
<Box align="center" className={clsx([styles.controls, wrapper, className])} />
```

```jsx
<Box
  className={clsx(styles.arrowIconBlock, styles[arrowsSize], className)}
  onClick={onClick}
/>
```

```js
const classes = clsx([
  styles.box,
  className,
  justify && styles[`justify_${justify}`],
  align && styles[`align_${align}`],
  wrap && styles.wrap
]);
```

## Local ESLint config

You can override local ESLint config to run in your IDE for the sake of convenience.

Create `.eslintrc.local.js` (it's git-ignored) file in the project root with the contents like this:

```js
module.exports = {
  extends: './.eslintrc.js',

  rules: {
    'prettier/prettier': 'warn'
  }
};
```

In this example we override prettier plugin to show as warning in your IDE rather than error, significantly lowering visual noise during coding.

ℹ️ Important line here is `extends: './.eslintrc.js'` which extends our base configuration.

ℹ️ This does NOT affect CI rules in any way - your build will still fail if it violates any of our base rules.

ℹ️ For this config to work you must manually set up ESLint in your IDE and point it to use this specific file:

For WebStorm:

1. Open Settings (File | Settings)
2. Navigate to Languages & Frameworks | JavaScript | Code Quality Tools | ESLint
3. In the "Configuration File" section, select "Configuration file" and point to `.eslintrc.local.js`

For VSCode:

1. Open Settings (Cmd + , on macOS or Ctrl + , on Windows/Linux)
2. Search for "eslint.options"
3. Add the following to your settings.json:
   ```json
   "eslint.options": {
     "configFile": ".eslintrc.local.js"
   }
   ```

## Options for customizing the partner: (LIKE UA13)

To launch a custom partner based on the main one, there are three methods that can be used separately or in combination:

1. Using `themeConfig`: This method allows for the override of certain styles and properties of elements using themeConfig.

2. `componentsConfig`: When using this method, we take a specific component, create it uniquely under the partner's properties, and use connectors to override the main component. It's important to note that for this type, we strive to keep the core logic in the core or extract it into a wrapper to reduce the amount of code duplication.

3. Creating a custom package: This method involves creating a custom package similar to those found in libraries and overriding the component using the known method pageComponentsMap.

### The first method is excellent for adding specific changes to the style of a component, both through inline styles and using a dynamic function. Let's consider an example with a `<Button />`:

```js
config = {
  elementsConfig: {
    Button: {
      intents: {
        primary: {
          dynamic: ({ isNextButton }) => {
            if (isNextButton) {
              return {
                styles: {
                  justifyContent: 'space-between'
                },
                elementRight: (
                  <Icon name="icons/general/arrow-right" size="auto" />
                )
              };
            }
            return {};
          },
          styles: {
            textTransform: 'none'
          }
        }
      },
      styles: {
        fontWeight: 'var(--b-font-weight-bold)',
        borderRadius: 'var(--b-border-radius-custom-button)'
      }
    }
    // ...
  }
};
```

In this configuration:

- The Button element is configured with different intents, such as "primary".
- The "primary" intent has a dynamic function that adjusts styles and adds an Icon element on the right side if isNextButton is true.
- The "primary" intent also defines styles, such as textTransform.
- Additionally, global styles for the Button element, such as fontWeight and borderRadius, are specified outside of the intents.
  This configuration allows for flexible styling and behavior customization of the Button component based on different intents and dynamic conditions.

```js
const Button = forwardRef((props, ref) => {
  const buttonConfig = useGetThemeConfig('Button');
  const {
    className,
    contentClass,
    intent,
    size,
    component: Component,
    children,
    iconLeft,
    iconRight,
    elementLeft,
    elementRight,
    fullWidth,
    actionType,
    disabled,
    iconOnly,
    processing,
    dataRole,
    styles: customStyles = {},
    customIconSize,
    ...restProps
  } = propsMerge(props, buttonConfig);
  // ...
});
```

- It uses the `useGetThemeConfig` hook to retrieve the configuration for the Button element from the theme.
- The props object passed to the Button component is merged with the button configuration using the propsMerge function, resulting in restProps containing the merged props.
- The extracted props are then used within the component for rendering and behavior logic.

The provided useGetThemeConfig custom hook allows components to retrieve theme configurations for a specified component name from a ThemesContext. Here's a breakdown of how it works:

```js
const useGetThemeConfig = (componentName) => {
  // Retrieve the themes context using useContext hook
  const [{ elementsConfig = {} }] = useContext(ThemesContext);

  // Return the theme configuration for the specified component name
  return elementsConfig?.[componentName] || {};
};
```

### The second method based on determined component using connector

The provided code defines a `componentsConfig` object that contains mappings between component names and their respective imports. Each component is imported from a specific file and assigned to a key within the `componentsConfig` object.

Here's a breakdown of the components included in the `componentsConfig`:

```js
import ErrorPage from './ErrorPage';
import EmptyProfile from './EmptyProfile';
import PaymentMethodSlide from './Payments/PaymentMethodSlide';
import EpayDepositForm from './Payments/EpayDeposit';
import EpayWithdrawForm from './Payments/EpayWithdrawForm';
import DigitalMethodsForm from './Payments/DigitalMethods';
import FirstDepositInfoMessage from './Payments/FirstDepositInfoMessage';
import Support from './Support';
import UserStatusComponent from './UserStatusComponent';
import TransactionsHistoryCardList from './TransactionsHistoryCardList';
import { PromotionsEmptyState } from './PromotionsEmptyState';
import { BonusHunterPromotions } from './BonusHunterPromotions';
import { PromoItemContent } from './Promo/PromoItem/index';
import { RecentlyPromoItem } from './Promo/RecentlyPromoItem';
import { DisconnectedPopup } from './DisconnectedPopup';
import { DesktopMessage } from './Notification/DesktopMessage';
import { MobileMessage } from './Notification/MobileMessage';

export const componentsConfig = {
  ErrorPage,
  PaymentMethodSlide,
  EpayDepositForm,
  DigitalMethodsForm,
  FirstDepositInfoMessage,
  EmptyProfile,
  EpayWithdrawForm,
  PromoItem: PromoItemContent,
  RecentlyPromoItem,
  Support,
  TransactionsHistoryCardList,
  PromotionsEmptyState,
  BonusHunterPromotions,
  UserStatusComponent,
  DisconnectedPopup,
  DesktopMessage,
  MobileMessage
};
```

By centralizing these component imports into a single componentsConfig object, it allows for easier management and usage of these components throughout the application. This approach simplifies the process of referencing and rendering these components in different parts of the codebase.

To demonstrate the usage of the connector for DigitalMethodsForm, you would typically import the DigitalMethodsForm component from the connector file instead of directly importing it from the component file.

- `connectors.js`:

```js
import { getThemesComponent } from '@namespace/themes';
import { DigitalMethodsForm as DefaultDigitalMethodsForm } from './index';

export const DigitalMethodsForm = getThemesComponent(
  DefaultDigitalMethodsForm,
  'DigitalMethodsForm'
);
```

- The provided `getThemesComponent` function is a higher-order component that dynamically retrieves a themed component based on a given name. Here's a breakdown of how it works::

```js
const getThemesComponent = (DefaultComponent, name) => (props) => {
  // Retrieve the theme components context using useThemeComponents hook
  const ContextComponent = useThemeComponents();

  // Check if a themed component with the given name exists in the context
  // If it does, use that themed component. Otherwise, use the default component.
  const Component = ContextComponent[name] || DefaultComponent;

  // Render the chosen component with the provided props
  return <Component {...props} />;
};
```

### The third one is to create own libs package

This is similar to method 2, except that we override our components in the page context instead.

A significant advantage here is that we maintain the package structure and utilize two approaches: changing components in the pageContext and a new method through componentsConfig.

### The last but not least, overriding Images/Icons

For adding custom or partner images, we create a copy of the existing package icons2 and add the desired images to it for addition or replacement. The ThemesContext we are familiar with will help us in this endeavor.

- We need to create an set of images or icons for current partner. It should be a plaint object where the keys are analogous image/icon names and the value is the image/icon itself.

````js
import Bonus from './images/bonus2.svg?url';
import EmptyCard from './images/empty_card.svg?url';
...

- An important point! Give the images analogous names as in the core components.

```js
export const iconsMap {
  'images/general/bonus_dark': Bonus,
  'images/general/empty_card': EmptyCard,
  ...
};
````

⚠️ Please, take a note that for icons that we are loading withut `url` query, we are using [react lazy](https://react.dev/reference/react/lazy):

```js
import { lazy } from 'react';

export default {
  'images/general/bonus_dark': lazy(() => import('./images/bonus2.svg')),
  'images/general/empty_card': lazy(() => import('./images/empty_card.svg')),
  ...
};
```

P.S. Here we add `_dark` to the names because the main and only one scheme is dark in general conditions we should add couples icons for white and dark schemes

- Wire up created sets to the partner app

```js
import { App as CoreApp, Page } from '@namespace/layout';

// icons and images set in current partner
import icons from '../../libs/icons2/icons';
import images from '../../libs/icons2/images';

const App = ({ ... }) => (
  <CoreApp
    ...
    themesImagesSet={images}
    themesIconsSet={icons}
  >
    <Page
      ...
    />
  </CoreApp>
);

export default App;
```

- Pass our new configurations through the context.

How it looks on `<Image />` component:

```js
export const Image = ({ src: externalPath, alt = '', ...rest }) => {
  const {
    colorScheme: { selectedColorMode }
  } = useColorScheme();
  const themesImages = useGetThemeImages(); // get obj of new images
  const mergedImages = { ...images, ...themesImages }; // merge old images with new ones
  // ...
};
```

useGetThemeImages:

```js
export const useGetThemeImages = () => {
  const [{ imagesSet = {} }] = useContext(ThemesContext);

  return imagesSet;
};
```

### Rendering of a CMS page within the container of another page

`<PageInContainer />` component gives us a possibility ro render partner page in a container of another page. Under the hood this component fetch all the required data for the page and renders it.

```js
import { PageInContainer } from '@namespace/layout';
...
export const LoginPageModal = () => {
  ...
  return (
     ...
     <PageInContainer pagePath="/login/" />
     ...
);
```

### Rendering of a CMS page within the modal

The app provides the capability to render a page inside a modal. This functionality is built on `<PageInContainer />` and is integrated into the app's core. To render a page in a modal, you need to include a query parameter in the URL. The query parameter name is `page-in-modal`, and its value should be the route of the desired page.

For example, to open the Login page in a modal, you would add `page-in-modal=/login/` to the URL. The modal will open automatically.

Additionally, there are two optional configurations in siteSettings.json related to this functionality:

#### `routesAsModalOnly: string[]`

This configuration ensures that specific routes listed in the array are always displayed in a modal. The app intercepts navigation to these routes and automatically opens them as modals. If someone tries to access these routes directly via the URL, a 404 page will be displayed.

Example:

In `siteSettings.json`:

```json
{
  ...
  "routesAsModalOnly": ["/login"],
  ...
}
```

- Any navigation to `/login/` — whether through links or JavaScript — will be intercepted. Instead of navigating, the app will append the query parameter to the URL and open the page in a modal.
- Attempting to directly access `/login/` in the browser will result in a 404 page.

## Webpack

You can run optional plugin `circular-dependency-plugin` to detect all circular deps in the project. To run - add this key to webpack / yarn command: `--env=circular`. Like this:

```shell
yarn dev-build --env=circular
```

## Prettier Configuration for CSS

To automatically format CSS files with Prettier, follow the configuration steps in your code editor.

---

### WebStorm

1. **Open WebStorm settings**
   Go to:
   `Settings` → `Languages & Frameworks` → `JavaScript` → `Prettier`

2. **Specify the Prettier path**
   In the "Prettier package" field, enter:

   ```bash
   ~/alf/node_modules/prettier

   ```

3. **Specify the run for files**
   In the "Run for files" field, enter:

   ```bash
   **/*.{js,ts,jsx,tsx,cjs,cts,mjs,mts,css}

   ```

4. **Enable Prettier formatting**

- Choose Run on 'Reformat Code' action
- Choose Run on save

### VS Code

1. **Install the Prettier extension**

- Open the Extensions panel (`Cmd + Shift + X` or `Ctrl + Shift + X`)
- Search for and install:
  **Prettier - Code formatter**
  Author: `esbenp.prettier-vscode`

2. **Open JSON settings**

- Press `Cmd + Shift + P` (or `Ctrl + Shift + P`)
- Type: `Preferences: Open User Settings (JSON)`
- Press Enter

3. **Add this block to `settings.json`**:

   ```json
   "[css]": {
     "editor.defaultFormatter": "esbenp.prettier-vscode",
     "editor.formatOnSave": true
   }
   ```


## Head tag testing

`react-helmet` is no more, we now use `@unhead/react`. We use `useHead()` instead of `<Head>` via common wrapper `useHead()` which resides in `@namespace/common`.

The wrapper is mocked by default in global jest config, so if you need to test head tags, you must:

1. add `jest.unmock('@namespace/common/src/hooks/useHead');` to your test file at the top (right after imports is good).
2. Wrap your component or hook in UnheadProvider and pass a head object to it. Like this:
```tsx
import { render, waitFor } from '@testing-library/react';
import { createHead, UnheadProvider } from '@unhead/react/client';
import { HeaderScripts } from './index';

const renderWithHead = () => {
  const head = createHead();

  return render(
    <UnheadProvider head={head}>
      <HeaderScripts />
    </UnheadProvider>
  );
};
```
3. In the actual tests wrap your `expect`s in `waitFor`. Like this:
```tsx
  await waitFor(() => {
  const script = document.head.querySelector('script');

  expect(script).toBeTruthy();
});
```
