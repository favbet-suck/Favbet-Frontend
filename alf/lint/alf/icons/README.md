# Icons

ESLint rule checks that `<Image src=""/>` and `<Icon name=""/>` used without extension.

Incorrect:

```js
<Image
  src="general/pb-diia-logo.svg"
  height="30px"
  alt="diia"
  right="5px"
/>

<Icon
  name="icons/user_menu/support.svg"
  color="txt_color_6"
  size="l"
/>
```

Correct:

```js
<Image
  src="general/pb-diia-logo"
  height="30px"
  alt="diia"
  right="5px"
/>

<Icon
  name="icons/user_menu/support"
  color="txt_color_6"
  size="l"
/>
```
