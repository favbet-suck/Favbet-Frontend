# Icons-image-src-to-name

ESLint rule checks that `<Image name=""/>` used instead of `<Image src="/>`.

```diff
<Image
- src="general/pb-diia-logo"
+ name="general/pb-diia-logo"
  height="30px"
  alt="diia"
  right="5px"
/>
```