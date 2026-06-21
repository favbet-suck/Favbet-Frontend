export const BUTTON_TYPES = {
  NONE: 'none',
  INSTALL: 'install',
  OPENAPP: 'openApp',
  CUSTOM: 'custom'
} as const;

export const expireMap = {
  no: {
    expires: 365
  },
  session: {},
  hrs24: {
    expires: 1
  },
  hrs72: {
    expires: 3
  }
} as const;
