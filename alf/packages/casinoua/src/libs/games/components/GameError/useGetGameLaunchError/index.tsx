import { useMemo } from 'react';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { IHUB_NOTIFICATION_TYPES } from '@namespace/games';

type ErrorData = {
  errorTextTranslationKey?: string;
  formattedTextTranslationKey?: { type: string; text: string }[];
  linkTo?: string;
  linkTextTranslationKey?: string;
};

type ErrorsMap = {
  [key: string]: ErrorData;
};

export const useGetGameLaunchError = (
  errorCode?: string
): ErrorData | undefined => {
  const routes = useGeneralRoutes();
  const { wallets } = routes;
  const { responsibleGamblingErrorCodeLinkToMap = {} } = useOtherSettings();

  const errorsMapNew: ErrorsMap = useMemo(() => {
    const rgExclusionLimit: ErrorData = {
      formattedTextTranslationKey: [
        {
          type: 'txt',
          text: 'accountingmessages.accounting_error_1067.1'
        },
        { type: 'accent', text: 'accountingmessages.accounting_error_1067.2' }
      ]
    };
    const rgBetReachedLimit: ErrorData = {
      errorTextTranslationKey: 'web.responsible.gambling.limits.bet.reached',
      linkTo: responsibleGamblingErrorCodeLinkToMap.ihub_1101,
      linkTextTranslationKey: 'web.responsible.gambling.limits.bet.change'
    };
    const rgLossReachedLimit: ErrorData = {
      formattedTextTranslationKey: [
        {
          type: 'txt',
          text: 'web.responsible.gambling.limits.loss.reached.1'
        },
        {
          type: 'accent',
          text: 'web.responsible.gambling.limits.loss.reached.2'
        },
        {
          type: 'txt',
          text: 'web.responsible.gambling.limits.loss.reached.3'
        }
      ],
      linkTo: responsibleGamblingErrorCodeLinkToMap.ihub_1102,
      linkTextTranslationKey: 'web.responsible.gambling.limits.loss.change'
    };
    const rgActivityLimit: ErrorData = {
      formattedTextTranslationKey: [
        {
          type: 'txt',
          text: 'web.responsible.gambling.limits.sessionduration.1'
        },
        {
          type: 'accent',
          text: 'web.responsible.gambling.limits.sessionduration.2'
        },
        {
          type: 'txt',
          text: 'web.responsible.gambling.limits.sessionduration.3'
        }
      ]
    };
    const rgNonSetLimits: ErrorData = {
      errorTextTranslationKey:
        'web.casino.unavailablegame.nonsetlimits.message',
      linkTo: responsibleGamblingErrorCodeLinkToMap.ihub_1104,
      linkTextTranslationKey: 'web.casino.unavailablegame.nonsetlimits.button'
    };

    return {
      ihub_1001: {
        errorTextTranslationKey: 'web.game.error.ihub_1001'
      },
      ihub_1003: {
        errorTextTranslationKey: 'casino.gameContainer.error.noActiveWallet',
        linkTo: wallets,
        linkTextTranslationKey: 'header.wallets'
      },
      ihub_1010: {
        errorTextTranslationKey: 'web.game.error.ihub_1010'
      },
      ihub_1011: {
        errorTextTranslationKey: 'web.game.error.ihub_1011'
      },
      ihub_1012: {
        errorTextTranslationKey: 'web.game.error.ihub_1012'
      },
      9: {
        errorTextTranslationKey: 'casino.gameContainer.error.cantStartSession'
      },
      noErrorCode: {
        errorTextTranslationKey: 'casino.gameContainer.error.noErrorCode'
      },
      ihub_1100: rgExclusionLimit,
      ihub_1101: rgBetReachedLimit,
      ihub_1102: rgLossReachedLimit,
      ihub_1103: rgActivityLimit,
      ihub_1104: rgNonSetLimits,
      [IHUB_NOTIFICATION_TYPES.blocked_by_missing_required_limits]:
        rgNonSetLimits
    };
  }, [wallets, responsibleGamblingErrorCodeLinkToMap]);

  return errorCode ? errorsMapNew[errorCode] : undefined;
};
