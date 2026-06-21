import { MouseEvent, useMemo, useRef } from 'react';
import {
  AText,
  ATextProps,
  Box,
  Button,
  ButtonIndents,
  Overlay
} from '@alf/uikit';
import { useFixScroll } from '@namespace/common';
import { testRegex } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { Icon, Image } from '@namespace/icons2';
import { useGetCurrentCurrency } from '@namespace/user/src/store';
import { BS_BONUSES_NOTIFICATION_TYPES, UP_TO_REGEX } from '../../constants';
import { useBonusTitleFormatter } from '../../hooks/useBonusTitle';
import { useLoadConvertationConfig } from '../../hooks/useLoadConvertationConfig';
import { useConvertationConfig } from '../../store/selectors/convertationConfig';
import {
  NormalizedBsBonusType,
  ProposedBonusType,
  PwbNotificationType
} from '../../types';
import { convertBonusFields } from '../../utils/convertBonusFields';
import { detectSplitBsBonus } from '../../utils/detectSplitBsBonus';

import styles from './index.module.css';

interface BonusPopupProps {
  showImage?: boolean;
  title?: string;
  imagePath?: string;
  subtitle?: string;
  acceptButtonText?: string;
  buttonIntent?: ButtonIndents;
  iconColor?: string;
  titleConfig?: ATextProps;
  onAccept?: () => void;
  onClose?: () => void;
  pwbNotification?: PwbNotificationType;
}

const DEFAULT_CONFIG: ATextProps = {
  size: '2xl',
  transform: 'uppercase',
  color: 'accent_color_2'
};

export const BonusPopup = ({
  showImage,
  imagePath = 'general/not_bonus_found2',
  title = '',
  subtitle = '',
  acceptButtonText = '',
  buttonIntent = 'secondary',
  iconColor = 'po_txt_color_1',
  titleConfig = DEFAULT_CONFIG,
  onClose = () => {},
  onAccept = () => {},
  pwbNotification
}: BonusPopupProps) => {
  const rootRef = useRef<HTMLDivElement>(null);

  const { t } = useI18n();
  const currency = useGetCurrentCurrency();
  const titleFormatter = useBonusTitleFormatter();

  const convertationConfig = useConvertationConfig();
  const { fieldsToConvert, rates, isLoaded } = convertationConfig;

  const { type, data: pwbNotificationData } = pwbNotification || {};
  const { singleCurrency = '', maxBonusAmount } = pwbNotificationData || {};

  const convertedData = convertBonusFields({
    bonus: pwbNotificationData as NormalizedBsBonusType,
    currency,
    fieldsToConvert,
    rates
  });

  const { campaignName = '' } =
    type === BS_BONUSES_NOTIFICATION_TYPES.PROPOSED && pwbNotificationData
      ? (pwbNotificationData as ProposedBonusType)
      : {};

  const splitBonusData = detectSplitBsBonus(campaignName);

  const preparedData = {
    ...convertedData,
    ...(splitBonusData
      ? {
          isSplitBsBonus: splitBonusData?.isSplitBsBonus,
          splitBonusFreeSpinsCount: splitBonusData?.freeSpinsCount,
          splitBonusTranslationKey: splitBonusData?.translationKey
        }
      : { isSplitBsBonus: false })
  };

  const titleNeedsToBeFormatted =
    testRegex(UP_TO_REGEX, campaignName) || splitBonusData?.isSplitBsBonus;

  const formattedName =
    type === BS_BONUSES_NOTIFICATION_TYPES.PROPOSED && campaignName
      ? titleFormatter(
          { ...(preparedData as NormalizedBsBonusType), currency },
          campaignName
        )
      : campaignName;

  const preventRatesLoading =
    type !== BS_BONUSES_NOTIFICATION_TYPES.PROPOSED ||
    !titleNeedsToBeFormatted ||
    !singleCurrency ||
    !maxBonusAmount;

  const shouldShowSkeleton = !isLoaded && !preventRatesLoading;

  const notificationSubtitle = useMemo(
    () =>
      type === BS_BONUSES_NOTIFICATION_TYPES.WAGERED
        ? subtitle
        : t('web.personaloffice.bonuses.notification.start.wagering', [
            preventRatesLoading ? campaignName : formattedName
          ]),
    [campaignName, formattedName, preventRatesLoading, subtitle, t, type]
  );

  useLoadConvertationConfig(preventRatesLoading);
  useFixScroll('BonusPopup', rootRef, true);

  const handleClick = (event: MouseEvent<HTMLDivElement>) => {
    event.stopPropagation();
  };

  const isIconPath = imagePath?.startsWith('icons');

  return (
    <Overlay classNames={{ wrapperClass: styles.container }} onClick={onClose}>
      <Box
        ref={rootRef}
        direction="column"
        onClick={handleClick}
        className={styles.notificationContainer}
      >
        <div className={styles.closeIcon}>
          <Icon
            size="l"
            name="icons/general/action/close"
            color={iconColor}
            onClick={onClose}
          />
        </div>
        {(showImage || !title) &&
          (isIconPath ? (
            <Icon className={styles.bonusImage} name={imagePath} size="l" />
          ) : (
            <Image
              className={styles.bonusImage}
              name={imagePath}
              alt="bonus image"
            />
          ))}
        {title && (
          <AText align="center" className={styles.title} {...titleConfig}>
            {title}
          </AText>
        )}
        {shouldShowSkeleton ? (
          <Box className={styles.skeletonSubtitle} />
        ) : (
          notificationSubtitle && (
            <AText
              size="l"
              breed="B"
              align="center"
              color="po_txt_color_1"
              className={styles.subtitle}
            >
              {notificationSubtitle}
            </AText>
          )
        )}
        <Box justify="center" align="center">
          <Button
            size="l"
            actionType="color1"
            intent={buttonIntent}
            className={styles.button}
            onClick={onAccept}
          >
            {acceptButtonText}
          </Button>
        </Box>
      </Box>
    </Overlay>
  );
};
