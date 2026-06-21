import clsx from 'clsx';
import { AText, Box, Button } from '@alf/uikit';
import { useOpenChat, useSupport } from '@namespace/chats';
import { useI18n } from '@namespace/i18n';
import { PROMO_TYPES } from '@namespace/promotions';

import styles from './index.module.css';

const promoTypeToTranslationRoot = {
  [PROMO_TYPES.promotion]: `web.promo.blocked`,
  [PROMO_TYPES.tournament]: 'web.tournaments.blocked'
};

// for now we only support promotion and tournament
type CasinoUaPromoType =
  | typeof PROMO_TYPES.promotion
  | typeof PROMO_TYPES.tournament;

type BonusHunterPromotionsProps = {
  activePromoType: CasinoUaPromoType;
};

export const BonusHunterPromotions = ({
  activePromoType
}: BonusHunterPromotionsProps) => {
  const { t } = useI18n();
  const { chatName } = useSupport();
  const { openChat } = useOpenChat(chatName);

  return (
    <>
      <Box align="center" direction="column" className={styles.wrapper}>
        <Box className={clsx([styles.bgImages, styles.bgLudomanImages])} />
        <Box className={styles.stopLogo} />

        <Box direction="column" className={styles.warningBlock}>
          <AText
            breed="RU"
            align="center"
            className={styles.infoText}
            color="txt_color_4"
          >
            {t(`${promoTypeToTranslationRoot[activePromoType]}.1`)}
            <AText
              breed="RU"
              align="center"
              className={styles.infoText}
              color="accent_color_4"
            >
              {t(`${promoTypeToTranslationRoot[activePromoType]}.2`)}
            </AText>
            <AText
              breed="RU"
              align="center"
              className={styles.infoText}
              color="txt_color_4"
            >
              {t(`${promoTypeToTranslationRoot[activePromoType]}.3`)}
            </AText>
          </AText>
        </Box>
        <Box className={styles.textContainer}>
          <AText
            className={styles.textInfo}
            breed="R"
            align="center"
            size="xl"
            color="txt_color_4"
          >
            {t(`${promoTypeToTranslationRoot[activePromoType]}.subtext`)}
          </AText>
        </Box>
        <Button
          onClick={openChat}
          className={styles.button}
          isNextButton={true}
          size="xl"
        >
          <AText className={styles.buttonText} size="xl" breed="R">
            {t(`${promoTypeToTranslationRoot[activePromoType]}.button`)}
          </AText>
        </Button>
      </Box>
    </>
  );
};
