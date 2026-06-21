export const MAX_RECONNECT_ATTEMPTS = 10 as const;

export const TOKEN_LS_KEY_PREFIX = 'HRCHAT_TOKEN' as const;

export const FILE_ACCEPTABLE_EXTENSIONS = [
  '.jpeg',
  '.png',
  '.webp',
  '.jpg',
  '.tiff',
  '.heic',
  '.heif',
  '.zip',
  '.arj',
  '.lzh',
  '.rar',
  '.uc2',
  '.tar',
  '.gz',
  '.cab',
  '.ace',
  '.7z',
  '.pdf',
  '.doc',
  '.docx',
  '.docm',
  '.epub',
  '.rtf',
  '.pages',
  '.odt'
];

export const FILE_MAX_SIZE = 8 * 1024 * 1024;

export const TYPING_END_TIMEOUT = 5000 as const; // 5s

export const HISTORY_LOAD_MESSAGES = 10 as const;

export const FILES_MAX_COUNT = 5 as const;

export const CHAT_ERRORS = {
  FILE_MAX_COUNT_EXCEEDED: 'FILE_MAX_COUNT_EXCEEDED'
} as const;
