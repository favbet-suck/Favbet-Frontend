import { useMemo } from 'react';
import { useOtherSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import {
  useIsAddictedUser,
  useStatuses,
  useUserOptions,
  useUserStore
} from '@namespace/user/src/store';
import { getContentKeys } from './utils/getContentKeys';

const useUnavailableGame = () => {
  const { t } = useI18n();
  const isAddictedUser = useIsAddictedUser();
  const {
    casinoSettings = {}
  }: { casinoSettings?: { casino?: { isOnlyVerifiedCanPlay?: boolean } } } =
    useOtherSettings() || {};
  const accountStatuses = useStatuses();
  const email = useUserStore('email');
  const {
    uploadAdditionalInfoDocTypes = []
  }: { uploadAdditionalInfoDocTypes?: string[] } =
    useUserOptions(['uploadAdditionalInfoDocTypes']) || {};
  const verificationKeys = getContentKeys({
    accountStatuses,
    email,
    uploadAdditionalInfoDocTypes,
    t: (k, params) => t(k, params as never)
  });
  const {
    casino: { isOnlyVerifiedCanPlay } = {}
  }: { casino?: { isOnlyVerifiedCanPlay?: boolean } } = casinoSettings;

  const content = useMemo(() => {
    if (isAddictedUser) {
      return {
        title: t('casino.unavailablegame.userinfo'),
        button: t('casino.unavailableGame.addictedUser.button')
      };
    }

    if (isOnlyVerifiedCanPlay) {
      return {
        title: verificationKeys.title,
        button: verificationKeys.button
      };
    }

    return {
      title: t('casino.unavailableGame.title'),
      button: t('casino.unavailableGame.button')
    };
  }, [isAddictedUser, isOnlyVerifiedCanPlay, t, verificationKeys]);

  return {
    titleText: content.title,
    buttonText: content.button
  };
};

export default useUnavailableGame;
