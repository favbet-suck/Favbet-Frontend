export type ErrorCode = 'ihub_1003' | '9';

const errorsMap: { [key in ErrorCode]?: string } = {
  ihub_1003: 'noActiveWallet',
  '9': 'cantStartSession'
};

export const getGameError = (errorCode: ErrorCode): string =>
  `casino.gameContainer.error.${errorsMap[errorCode] || String(errorCode)}`;
