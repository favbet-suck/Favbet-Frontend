import { get } from 'lodash-es';
import { useOtherSettings } from '@namespace/cms';
import { useUserStore } from '@namespace/user/src/store';

export const useGetChatSocketUrl = (): string => {
  const isVipUser = useUserStore('isVipUser');
  const otherSettings = useOtherSettings();
  const {
    baseUrl = '',
    vipKey = '',
    generalKey = ''
  } = get(otherSettings, 'customChat.chatSocketUrl', {});

  const postfix = baseUrl[baseUrl.length - 1] === '/' ? '' : '/';

  return `${baseUrl}${postfix}${isVipUser && vipKey ? vipKey : generalKey}`;
};
