# Navigation Menu Library

A flexible and configurable navigation menu component that supports both desktop and mobile layouts with various menu item types including links, dropdowns, groups, and custom components.

## Features

- **Desktop Navigation Menu** - Collapsible sidebar navigation with persistent state
- **Mobile Navigation Menu** - Mobile-optimized navigation layout
- **Link Items** - Standard navigation links
- **Dropdown Components** - Collapsible menu sections with nested items
- **Group Components** - Grouped menu items without dropdown behavior
- **Custom Components** - Extensible custom menu items (bonus wheel, language selector, etc.)

## Basic Usage

### Desktop Navigation Menu

```tsx
import { DesktopNavigationMenu } from '@namespace/navigation-menu';

const config = [
  {
    type: 'link',
    label: 'Home',
    link: '/',
    icon: 'home-icon'
  },
  {
    type: 'dropdown',
    label: 'Sports',
    icon: 'sports-icon',
    items: [
      [
        {
          type: 'link',
          label: 'Football',
          link: '/sports/football'
        },
        {
          type: 'link',
          label: 'Basketball',
          link: '/sports/basketball'
        }
      ]
    ]
  }
];

export const Component = () => {
  const { navigationMenuConfig } = useOtherSettings();
  const { desktop } = navigationMenuConfig;

  return <DesktopNavigationMenu config={desktop} />;
};
```

### Mobile Navigation Menu

```tsx
import { MobileNavigationMenu } from '@namespace/navigation-menu';

export const Component = () => {
  const { navigationMenuConfig } = useOtherSettings();
  const { mobile } = navigationMenuConfig;
  const { casino, sports } = mobile;

  return isCasinoMenu ? (
    <MobileNavigationMenu config={casino} />
  ) : (
    <MobileNavigationMenu config={sports} />
  );
};
```

## Configuration

The navigation menu is configured through the `navigationMenuConfig` which should be present in `otherSettings`. Each menu item can be one of several types:

### Link Items

Standard navigation links that redirect users to different pages.

```tsx
{
  type: 'link',
  label: 'web.categories.newgames',
  link: '/casino/newgames',
  icon: '/minio/navigation-menu/someicon.svg',
  isActive: false,
  isIconActive: false,
  isAuthorizationRequired: true
}
```

#### Properties

- **type** [string] - For link components, always `'link'`
- **link** [string] - The URL where this menu item will navigate to
- **label** [string] (optional) - Translation key for the current menu item
- **icon** [string] (optional) - Icon URL or icon name (if present in code) for the current menu item
- **isActive** [boolean] (optional) - Whether the menu item is highlighted
- **isIconActive** [boolean] (optional) - Whether the menu item icon is highlighted
- **isAuthorizationRequired** [boolean] (optional) - If `true`, unauthorized users will be redirected to login or signup on click
- **isHiddenForUnauthorized** [boolean] (optional) - If `true`, unauthorized users will not see the menu item

### Dropdown Components

Collapsible sections containing nested menu items.

```tsx
{
  type: 'dropdown',
  label: 'web.categories.casino',
  icon: '/minio/navigation-menu/someicon.svg',
  id: 'casino-dropdown',
  localStorageStateKey: 'casino_items_dropdown_open',
  isOpenByDefault: false,
  items: [
    [
      { type: 'link', label: 'Profile', link: '/profile' },
      { type: 'link', label: 'Settings', link: '/settings' }
    ],
    [
      { type: 'link', label: 'Logout', link: '/logout' }
    ]
  ]
}
```

#### Properties

- **type** [string] - For dropdown components, always `'dropdown'`
- **label** [string] (optional) - Translation key for the current menu item
- **icon** [string] (optional) - Icon URL or icon name (if present in code) for the current menu item
- **id** [string] (optional) - Unique identifier needed to handle specific events
- **localStorageStateKey** [string] (optional) - Stores dropdown state (expanded/collapsed) in localStorage to preserve the previously set state
- **isOpenByDefault** [boolean] (optional) - Represents the dropdown's default state. Default is `false`
- **items** [Array] - List of blocks that contain navigation menu items. Blocks are visually divided by horizontal lines and can contain Link Items and Custom Items

### Group Components

Visual groupings of menu items without dropdown behavior.

```tsx
{
  type: 'group',
  label: 'Quick Actions',
  items: [
    [
      { type: 'link', label: 'New Project', link: '/projects/new' },
      { type: 'link', label: 'Import Data', link: '/import' }
    ]
  ]
}
```

#### Properties

- **type** [string] - For group components, always `'group'`
- **label** [string] (optional) - Translation key for the current menu item
- **items** [Array] - List of blocks that contain navigation menu items. Blocks are visually divided by horizontal lines and can contain Link Items and Custom Items

### Custom Components

Extensible custom menu items for special functionality.

```tsx
{
  type: 'menu-toggle',
  label: 'Toggle Menu',
  icon: 'menu-icon'
}

{
  type: 'language',
  label: 'Language',
  icon: 'globe-icon'
}

{
  type: 'bonus-wheel',
  label: 'Bonus',
  icon: 'wheel-icon'
}
```

#### Properties

- **type** [string] - For custom components, this can be any string. We rely on these names in the code
- **label** [string] (optional) - Translation key for the current menu item
- **icon** [string] (optional) - Icon URL or icon name (if present in code) for the current menu item
- **isActive** [boolean] (optional) - Whether the menu item is highlighted
- **isIconActive** [boolean] (optional) - Whether the menu item icon is highlighted
- **isAuthorizationRequired** [boolean] (optional) - If `true`, unauthorized users will be redirected to login or signup on click

#### Available Custom Component Types

- `menu-toggle` - Toggle menu collapse state
- `language` - Language selector dropdown
- `bonus-wheel` - Bonus wheel component
- `activities` - Activities component
- `live-support` - Live support component
- `sports-items` - Sports-specific menu items

**⚠️ Note:** If you provide a menu item type that is not in the list, it will be rendered as a default menu item with no action.

## Styling

The library supports extensive CSS class customization through the `classNames` prop:

```tsx
const classNames = {
  item: {
    wrapper: 'custom-item-wrapper',
    icon: {
      wrapper: 'custom-icon-wrapper'
    },
    text: 'custom-text-class',
    tooltip: 'custom-tooltip-class'
  },
  group: {
    wrapper: 'custom-group-wrapper',
    listItem: {
      wrapper: 'custom-list-item-wrapper'
    }
  },
  dropdown: {
    wrapper: 'custom-dropdown-wrapper',
    toggleButton: 'custom-toggle-button'
  }
};

<DesktopNavigationMenu config={config} classNames={classNames} />;
```

## Configuration Example

Here's an example based on actual site settings:

```tsx
const navigationConfig = [
  {
    type: 'link',
    label: 'Live',
    link: '/live/all/',
    icon: '/minio/navigationmenu/navmenu/live.svg',
    isActive: true
  },
  {
    type: 'link',
    label: 'Sports',
    link: '/sports/',
    icon: '/minio/navigationmenu/navmenu/sports.svg'
  },
  {
    type: 'dropdown',
    label: 'Games',
    icon: '/minio/navigationmenu/navmenu/games.svg',
    items: [
      [
        { type: 'link', label: 'Casino', link: '/casino/' },
        { type: 'link', label: 'Live Casino', link: '/live-casino/' }
      ],
      [
        { type: 'link', label: 'Virtual Sports', link: '/virtual-sports/' },
        { type: 'link', label: 'Instant Games', link: '/instant-games/' }
      ]
    ]
  },
  {
    type: 'language',
    label: 'Language',
    icon: '/minio/navigationmenu/navmenu/language.svg'
  },
  {
    type: 'menu-toggle',
    icon: '/minio/navigationmenu/navmenu/toggle.svg'
  }
];
```
