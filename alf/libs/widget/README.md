# WIDGET

Betting Widget integration to Partner’s website

It is necessary to embed script to a partner’s website page:
```
<script src="https://{ preparedSiteUrl }/sdk.js"></script>
```
When the script are embedded, a window.BI_WIDGET.init function is defined in a global scope js (window). The function is 
to be called along with the list of attributes.

```
window.BI_WIDGET.init({
    path: PATH,
    lang: LANG,
    token: TOKEN,
    onLogin: ON_LOGIN,
    onRegister: ON_REGISTER,
    onError: ON_ERROR,
    onMount: ON_MOUNT,
    url: URL,
    element: ELEMENT,
    scrollFixedOffsets: SCROLL_FIXED_OFFSETS,
    bottomFixedOffsets: BOTTOM_FIXED_OFFSETS,
    linkToCustomStyles: LINK_TO_CUSTOM_STYLES,
    theme: THEME
})
```
```
• PATH - path to widget on the client;
• LANG - widget language;
• TOKEN - token, used to log in at the backend side;
• ON_LOGIN - callback, that is invoked when pressing Logon button;
• ON_REGISTER - callback, invoked when pressing Registration button;
• ON_ERROR - callback, invoked when the widget initialization fails;
• ON_MOUNT - callback, invoked when the widget is successfully initialized;
• URL - url is provided by our company;
• ELEMENT - link to the element where the widget will be embedded. The element block should be as wide as possible on the page;
• SCROLL_FIXED_OFFSETS - Optional field that can be null, undefined, or [{from: 320, to: 760, offset: 50}]. Where "from"/"to" the width of the screen in px in which this condition will work, "offset" the deviation from the top of the screen;
• BOTTOM_FIXED_OFFSETS - Optional field that can be null, undefined, or [{from: 320, to: 760, offset: 50}]. Where "from"/"to" the width of the screen in px in which this condition will work, "offset" the deviation from the bottom of the screen;
• LINK_TO_CUSTOM_STYLES - Optional field that can be null, undefined, or string. Links to custom styles that the customer can add;
• THEME - An optional field that can be null, undefined, or a string. The name of the theme they want to use;
```

Example of function call with attributes:
```
window.BI_WIDGET.init({
    path: '/sports',
    lang: 'ru',
    token: '965afe20d381156c9bf1111e7c2453f.1qpoPIs8Hw2ufZR4zkWioTtsq1k',
    onLogin: () => alert('onLogin'),
    onRegister: () => alert('onRegister'),
    onError: () => alert('onError'),
    onMount: () => alert('onMount'),
    url: 'https://{ preparedSiteUrl }',
    element: document.getElementById('root'),
    scrollFixedOffsets: [{from: 320, to: 760, offset: 50}, {from: 761, to: 10000, offset: 60}],
    bottomFixedOffsets: [{from: 320, to: 767, offset: 57}, {from: 767, to: 10000, offset: 0}],
    linkToCustomStyles: 'https://customsite.com/iframe_custom_stules.css',
    theme: 'india_widget_light_violet'
})
```

Consequently, Widget is displayed on a page.

# BET HISTORY

In order to render the betting history page, you need to wait for the script to load, after that the function window.BI_WIDGET.initBetHistoryPage is defined in the global scope of js (window). Function
is called with a list of attributes.

```
window.BI_WIDGET.initBetHistoryPage({
    lang: LANG,
    token: TOKEN,
    onLogin: ON_LOGIN,
    onError: ON_ERROR,
    onMount: ON_MOUNT,
    url: URL,
    element: ELEMENT,
    linkToCustomStyles: LINK_TO_CUSTOM_STYLES,
    width: '100%',
    height: 'calc(100vh - 271px)',
    theme: THEME
})
```
```
• LANG - widget language;
• TOKEN - token, used to log in at the backend side;
• ON_LOGIN - callback, that is invoked when pressing Logon button;
• ON_REGISTER - callback, invoked when pressing Registration button;
• ON_ERROR - callback, invoked when the widget initialization fails;
• ON_MOUNT - callback, invoked when the widget is successfully initialized;
• URL - url is provided by our company;
• ELEMENT - link to the element where the widget will be embedded. The element block should be as wide as possible on the page;
• LINK_TO_CUSTOM_STYLES - Optional field that can be null, undefined, or string. Links to custom styles that the customer can add;
• HEIGHT - Optional initial height on page load (default 100vh)
• WIDTH - Optional page width (default 100%);
• THEME - An optional field that can be null, undefined, or a string. The name of the theme they want to use;
```

Example of function call with attributes:
```
window.BI_WIDGET.initBetHistoryPage({
    lang: 'ru',
    token: '1954ba35ee65329baf502a8034fc401e',
    onError: () => alert('onError'),
    onMount: () => {},
    onLogin: () => alert('onLogin'),
    width: '100%',
    height: 'calc(100vh - 271px)',
    url: 'http://localhost:3000',
    height: 'calc(100vh - 271px)',
    element: document.getElementById('root'),
    linkToCustomStyles: 'http://localhost:3001/iframe_custom_stules.css',
    theme: 'india_widget_light_violet'
})
```