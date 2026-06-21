import { socketSend } from '@namespace/socket';

export const setAccountingLanguage = (lang: string) =>
  socketSend({
    cmd: 'accounting/set_language',
    cid: 'accounting/set_language',
    data: { language: lang }
  });
