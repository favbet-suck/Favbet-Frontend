# Icons

### To use icons

import { Icon, Flag } from '@namespace/icons'

`.icon { color: red; }`

`<Icon currentColor={true} classNames={{ wrapperClass: styles.icon }}>`

### currentColor={true} makes internal svg inherit it's container color

inside `icon.module.css` there are lines that make use of currentColor, feel free to add additional selectors if you need to cover your case

`.currentColor svg { fill: currentColor; }`

`.currentColor svg path { fill: currentColor; }`

svg files are split into several folders. Pick the most appropriate `folderName` for your case and re-export component from `{folderName}.js` look at the example

`export Burger from './icons/Burger.svg'`

### To use images

Images from icons/images when need 1 image for all partners, using as `<Image src="aa/aa" />` import { Image } from `'@namespace/icons2'`

Images from public when need per-partner image, using as `<img src="/image/image.svg"/>`
