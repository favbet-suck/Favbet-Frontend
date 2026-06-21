const defaultHelpers = [
  'helpers',
  'helpers-store',
  'flags-icons',
  'analytics',
  'themes',
  'device',
  'socket',
  'icons2',
  'validators',
  'ab-test',
  'telegram-app',
  'endpoints'
];

const helpers = [
  'uikit',
  'cms',
  'segments',
  'router',
  'i18n',
  'snippets',
  'widget',
  'common',
  'chats',
  'forms',
  'notifications',
  'cookie-management'
];

export const rules = [
  {
    module: ['helpers'],
    enableImports: []
  },
  {
    module: ['helpers-store'],
    enableImports: ['helpers', 'analytics']
  },
  {
    module: ['flags-icons'],
    enableImports: []
  },
  {
    module: ['analytics'],
    enableImports: ['helpers', 'helpers-store']
  },
  {
    module: ['themes'],
    enableImports: ['helpers', 'helpers-store']
  },
  {
    module: ['device'],
    enableImports: ['helpers', 'helpers-store']
  },
  {
    module: ['socket'],
    enableImports: [
      'helpers',
      'helpers-store',
      'flags-icons',
      'analytics',
      'themes',
      'device'
    ]
  },
  {
    module: ['icons2'],
    enableImports: [
      'helpers',
      'helpers-store',
      'flags-icons',
      'analytics',
      'themes',
      'device'
    ]
  },
  {
    module: ['validators'],
    enableImports: [
      'helpers',
      'helpers-store',
      'flags-icons',
      'analytics',
      'themes',
      'device'
    ]
  },
  {
    module: ['ab-test'],
    enableImports: [
      'helpers',
      'helpers-store',
      'flags-icons',
      'analytics',
      'themes',
      'device',
      'cms',
      'user'
    ]
  },
  {
    module: ['uikit'],
    enableImports: [...defaultHelpers]
  },
  {
    module: ['i18n'],
    enableImports: [...defaultHelpers, 'uikit']
  },
  {
    module: ['cms'],
    enableImports: [...defaultHelpers, 'uikit', 'i18n']
  },
  {
    module: ['segments'],
    enableImports: [...defaultHelpers, 'uikit', 'i18n']
  },
  {
    module: ['router'],
    enableImports: [...defaultHelpers, 'uikit', 'i18n', 'cms']
  },
  {
    module: ['forms'],
    enableImports: [...defaultHelpers, 'cms', 'i18n', 'uikit']
  },
  {
    module: ['common'],
    enableImports: [
      ...defaultHelpers,
      'cms',
      'segments',
      'router',
      'i18n',
      'uikit',
      'widget'
    ]
  },
  {
    module: ['chats'],
    enableImports: [...defaultHelpers, 'user', 'i18n', 'common', 'cms']
  },
  {
    module: ['widget'],
    enableImports: [...defaultHelpers, 'i18n']
  },
  {
    module: ['snippets'],
    enableImports: [...defaultHelpers, 'i18n', 'common', 'segments', 'cms']
  },
  {
    module: ['user'],
    enableImports: [
      ...defaultHelpers,
      'i18n',
      'common',
      'segments',
      'cms',
      'forms',
      'router'
    ]
  },
  {
    module: ['cookie-management'],
    enableImports: [...defaultHelpers, 'i18n', 'common', 'cms', 'router']
  },
  {
    module: ['notifications'],
    enableImports: [
      ...defaultHelpers,
      'i18n',
      'common',
      'games',
      'user',
      'widget',
      'cms',
      'router'
    ]
  },
  {
    module: ['native-app'],
    enableImports: [
      ...defaultHelpers,
      'i18n',
      'common',
      'segments',
      'user',
      'widget',
      'cms',
      'router'
    ]
  },
  {
    module: ['betslip'],
    enableImports: [...defaultHelpers, ...helpers, 'auth', 'user']
  },
  {
    module: ['account'],
    enableImports: [...defaultHelpers, ...helpers, 'auth', 'user']
  }
];

// [
//   'helpers',
//   'helpers-store',
//   'flags-icons',
//   'analytics',
//   'themes',
//   'device',
//   'socket',
//   'icons2',
//   'validators',
//   'ab-test'
// ];
