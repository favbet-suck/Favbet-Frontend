import { AText, Box, Button } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { useI18n, useLocation } from '@namespace/i18n';
import { useNavigate, useSearchParams } from '@namespace/router';
import { HASH_BONUS_WHEEL } from '@namespace/wheel-of-fortune';

import styles from './index.module.css';

export const WheelBonusOffer = () => {
  const { t } = useI18n();
  const { isDesktop } = useDeviceStore();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const searchParams = useSearchParams();
  const { playMode } = searchParams;

  const handleClick = (e) => {
    e.stopPropagation();

    navigate({
      search: playMode ? `playMode=${playMode}` : undefined,
      pathname,
      hash: HASH_BONUS_WHEEL
    });
  };

  return (
    <Box direction="column" gap="s">
      <AText breed="R" size="m" color="input_txt">
        {t('web.personaloffice.deposit.noBonus.available')}
      </AText>
      <Box gap="m" align="center" className={styles.wrapper}>
        <img
          className={styles.wheelImg}
          src="/minio/bonuses/icons/wheelOfFortune.png"
          alt="wheel of Fortune"
        />
        <Box gap={isDesktop ? 'm' : 'xs'} className={styles.rightBox}>
          <AText
            size="m"
            color="input_txt"
            breed="B"
            className={styles.subtitle}
          >
            {t('web.personaloffice.wheeloffortune.offer')}
          </AText>
          <Button
            onClick={handleClick}
            data-role="spin-wheel-button"
            className={styles.spinButton}
          >
            {t('web.wheel.spin.button')}
          </Button>
        </Box>
      </Box>
    </Box>
  );
};
