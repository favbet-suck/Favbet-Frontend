import { useCallback, useMemo } from 'react';
import { isEmpty } from 'lodash-es';
import { FullScreenNotification } from '@alf/uikit';
import { BS_BONUSES_NOTIFICATION_TYPES } from '@namespace/bonuses/src/constants';
import { useGeneralRoutes } from '@namespace/cms';
import { useGetCurrencySymbol } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import { useThemeComponents } from '@namespace/themes';

type WageredBonusType = {
  amount: string;
  currency: string;
  availableBonusCount: number;
};

type ProposedBonusType = {
  campaignId: number;
  campaignName: string;
  bonusId: number;
};

type PWBBonusNotificationProps = {
  onClose: () => void;
  notificationProps: {
    data: WageredBonusType | ProposedBonusType;
    type:
      | typeof BS_BONUSES_NOTIFICATION_TYPES.WAGERED
      | typeof BS_BONUSES_NOTIFICATION_TYPES.PROPOSED;
  };
};

const PWBBonusNotification = ({
  onClose,
  notificationProps
}: PWBBonusNotificationProps) => {
  const { data: pwbNotificationData, type = '' } = notificationProps || {};

  const { campaignName, bonusId, campaignId } =
    type === BS_BONUSES_NOTIFICATION_TYPES.PROPOSED && pwbNotificationData
      ? (pwbNotificationData as ProposedBonusType)
      : {};

  const {
    amount = '',
    currency = '',
    availableBonusCount
  } = type === BS_BONUSES_NOTIFICATION_TYPES.WAGERED && pwbNotificationData
    ? (pwbNotificationData as WageredBonusType)
    : {};

  const getCurrencySymbol = useGetCurrencySymbol();
  const currencySymbol = getCurrencySymbol(currency);
  const { t } = useI18n();
  const { push } = useHistory();
  const { fundsBonusList, bsBonusDetails } = useGeneralRoutes();
  const { BonusPopup: PartnerPWBPopup } = useThemeComponents() || {};

  const notificationTitle = useMemo(
    () =>
      type === BS_BONUSES_NOTIFICATION_TYPES.WAGERED
        ? t('web.personaloffice.bonuses.notification.completed.label')
        : '',
    [t, type]
  );

  const notificationSubtitle = useMemo(
    () =>
      type === BS_BONUSES_NOTIFICATION_TYPES.WAGERED
        ? t('web.personaloffice.bonuses.notification.completed', [
            amount,
            currencySymbol
          ])
        : t('web.personaloffice.bonuses.notification.start.wagering', [
            t(`content.bonus.template.name.bs.${campaignId}`, campaignName)
          ]),
    [amount, campaignId, campaignName, currencySymbol, t, type]
  );

  const acceptButtonText = useMemo(
    () =>
      type === BS_BONUSES_NOTIFICATION_TYPES.WAGERED
        ? t('web.personaloffice.bonuses.button.completed.continue')
        : t('web.personaloffice.bonuses.button.view.bonus'),
    [t, type]
  );

  const onAccept = useCallback(() => {
    if (availableBonusCount && availableBonusCount > 0) {
      push(fundsBonusList);
    } else if (type === BS_BONUSES_NOTIFICATION_TYPES.PROPOSED) {
      push(`${bsBonusDetails}/${bonusId}`);
    }
    onClose();
  }, [
    availableBonusCount,
    type,
    onClose,
    push,
    fundsBonusList,
    bsBonusDetails,
    bonusId
  ]);

  const Popup = PartnerPWBPopup || FullScreenNotification;

  if (isEmpty(pwbNotificationData)) {
    return null;
  }

  return (
    <Popup
      onClose={onClose}
      onAccept={onAccept}
      title={notificationTitle}
      subtitle={notificationSubtitle}
      acceptButtonText={acceptButtonText}
      pwbNotification={notificationProps}
    />
  );
};

export default PWBBonusNotification;
