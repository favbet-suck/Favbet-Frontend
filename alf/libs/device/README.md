# Device
- [Hooks](#hooks)
- [Utils](#utils)
- [Store](#store)

## Hooks
### useResizeObserver
Returned current window / element width and height.

`Incoming props`
* `elementRef` -  ref to the element, if it doesn't exist then `window.innerWidth` is taken.
* `wait` -  recalculation period.

### useScreenSize
Returned screen width or screen size type. 

#### Screen types
* `extraSmallScreen`
* `smallScreen`
* `mediumScreen` 
* `largeScreen`
* `fullHd`.

#### Incoming props
* `isReturnWidth` -  if `true` returned screen width with scroll elements.

## Utils

### detectFormFactor
Detected `deviceFormFactor` based on `userAgent`.

### detectOrientation
Sets device orientation.

#### Orientation types
* `isPortrait`
* `isLandscape`

### detectOs
Returned `true` if current OS is `IOS`.

### getFormFactor
Sets mobile formFactor for `tablet`.

`Incoming props`
* `deviceFormFactor`

### isIE
Returned `true` if current browser is `IE`.

### updatePageType
Updated `pageType` when `screenSize` was changed.

#### pageType types
* `isMobile`
* `isTablet`
* `isDesktop`

#### Incoming props
* `screenSize`

### detectDevice
Merged all info from `detectFormFactor`, `detectOrientation`, `detectOs`, `updatePageType` and `isIE`.

## Store
`useDeviceStore` - zustand store hook returns object with few properties.

* `deviceFormFactor` - mobile / tablet / desktop
* `isDesktop` - Boolean
* `isDesktopDevice` - Boolean
* `isIE` - Boolean
* `isIOS` - Boolean
* `isLandscape` - Boolean
* `isMobile` - Boolean
* `isMobileDevice` - Boolean
* `isPortrait` - Boolean
* `isTablet` - Boolean
* `isTabletDevice` - Boolean
* `orientation` - landscape / portrait
* `pageType` - mobile / tablet / desktop