## Common

## Components

### ResponsiveImage
Image wrapper component that provides a quick way for adding different source sizes and formats variations for image using native `srcset` and `sizes` attributes. 
This improves performance by serving a final user the best possible image needed in context of user's device but not more than that.

Component works in two ways depending on `srcSetUnitsType` prop. See more info below.

**FOR NOW ONLY 'x' `srcSetUnitsType` WILL BE SUPPORTED ON CMS SIDE**

Component uses `<picture>` tag under the hood for serving different img formats. In case of error - regular `img` component is used

Global settings for this component located in otherSettings -> `responsiveImageConfig` object

#### responsiveImageConfig
* `isEnabled`: setting for enabling / disabling responsive images feature. In case if feature is disabled - component will render regular `<img>` component with given props.
* `xSizes`: setting needed when using 'x' `srcSetUnitsType`. Final image 'x' variations in srcSet depend on this setting.
* `imageSizes`: setting needed when using 'w' `srcSetUnitsType`. Overall, settings "inspired" by Next.js Image component. imageSizes represents all possible image sizes that are available for one image.
* `formats`: extra formats for image to generate additional `<source>` components in the final `<picture>` component, besides the initial image format. Tested and supported total formats for now: avif / png / jpg / jpeg / webp. Order of given formats doesn't matter. For gif format - regular img component will be rendered with no sizes variations


#### ResponsiveImage Props

| Prop | Type | Default | Description |
|:---|:---|:---|:---|
| srcSetUnitsType | `String` | `x` | Type of unites used for generating image srcSet. Possible values - 'x'/'w'. **For now CMS side is ready to work only with 'x' type of units, so don't use 'w' units type for now.**  |
| onError | `Function` |  | Function called in case if both cropped size image and initial src image failed to load. |
| sizesRange | `String` | `256-3840` | **USED ONLY WITH 'w' srcSetUnitsType**. Range of needed sizes for image. Both sizes should be taken from `imageSizes`. How to understand what sizes to set ? Range start - take minimal possible image width that can be rendered in css pixels (basically what size is given in browser devtools). Range end -  maximum size (also from devtools) multiplied by 3 (3 is max pixel ratio on devices nowadays, but 4 also might be used here). So now you have your image range, now take closest possible values from `imageSizes` and provide them in this prop. For example casino game image in lobby has size range 148px - 225px across all devices sizes (from mobile 320px to tablet 1920px), so `256-828` range is suitable here. |
| sizes | `string` | 100vw | **USED ONLY WITH 'w' srcSetUnitsType** . This is native img attribute. ResponsiveImage just passes it down for now, but it's important to mention this one because this attribute is used by browser in calculations for needed image. If `srcset` is specified but no `sizes` is passed - “100vw” is the assumed default size of the image.   |
| ... |  |  | Any other image attribute |

#### Usage examples

Using with 'x' srcSetUnitsType
```js
import { LazyResponsiveImage } from '@namespace/common';

<LazyResponsiveImage
    src={image}
    srcSetUnitsType="x"
    alt="alt"
    ...
/>

```
Using with 'w' srcSetUnitsType. In given example we know that image takes roughly 100% space - on mobile devices / 50% space - on tablet / 30% - on desktop;
```js
import { LazyResponsiveImage } from '@namespace/common';

<LazyResponsiveImage
    src={src}
    srcSetUnitsType="w"
    alt="alt"
    sizesRange="640-2048"
    sizes="(max-width: 480px) 100%, (max-width: 1024px) 50%, 30%"
    ...
/>
```

#### Links
Living some useful information on topic of responsive images
- General info 
    - [Responsive images MDN docs](https://developer.mozilla.org/en-US/docs/Learn/HTML/Multimedia_and_embedding/Responsive_images)
    - [A Guide to the Responsive Images Syntax in HTML from CSS Tricks](https://css-tricks.com/a-guide-to-the-responsive-images-syntax-in-html/)
    - [React srcset for Responsive Images guide by Crystallize](https://crystallize.com/blog/react-srcset-for-responsive-images)

- 'w' units vs 'x' units: 
    - [Responsive images – when to use x or w units in the img srcset](https://www.js-craft.io/blog/responsive-images-when-to-use-x-or-w-units-in-the-img-srcset/)
    - [srcset x vs w : Which to use? In what situation? A simple guide](https://livefiredev.com/srcset-x-vs-w-which-to-use-in-what-situation-a-simple-guide/)

- Similar solutions examples:
    - [Next.js Image component](https://nextjs.org/docs/pages/api-reference/components/image)
    - [react-imgix solution](https://github.com/imgix/react-imgix)
    - [crystallize Image component](https://www.npmjs.com/package/@crystallize/reactjs-components)


### LazyResponsiveImage
Basically `ResponsiveImage` wrapped in `LazyLoadComponent` from `react-lazy-load-image-component` lib.