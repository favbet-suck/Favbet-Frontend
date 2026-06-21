import { AText, Box, Button } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { LocalizedLink, useI18n } from '@namespace/i18n';

import styles from './index.module.css';

type BonusHunterErrorScreenProps = {
  textMobileHeader: string;
  textMain1: string;
  textMain2: string;
  textMain3: string;
  subtext: string;
  buttonText: string;
};

export const BonusHunterErrorScreen = ({
  textMain1,
  textMain2,
  textMain3,
  textMobileHeader,
  subtext,
  buttonText
}: BonusHunterErrorScreenProps) => {
  const { t } = useI18n();
  const { home } = useGeneralRoutes();
  const { isDesktop } = useDeviceStore();

  return (
    <>
      {!isDesktop && (
        <AText
          breed="B"
          color="txt_color_1"
          size="xl"
          className={styles.titleClass}
        >
          {t(textMobileHeader)}
        </AText>
      )}

      <Box align="center" direction="column" className={styles.wrapper}>
        <Box className={styles.stopLogo} />

        <Box direction="column" gap="s">
          <Box direction="column" className={styles.warningBlock}>
            <AText
              component="span"
              breed="BU"
              align="center"
              size="xl"
              className={styles.infoText}
              color="txt_color_1"
            >
              {t(textMain1)}
              <AText
                breed="BU"
                align="center"
                size="xl"
                className={styles.infoText}
                color="txt_color_1"
              >
                {t(textMain2)}
              </AText>
              <AText
                breed="BU"
                align="center"
                size="xl"
                className={styles.infoText}
                color="txt_color_1"
              >
                {t(textMain3)}
              </AText>
            </AText>
          </Box>
          <AText
            className={styles.textInfo}
            breed="R"
            align="center"
            size="m"
            color="txt_color_1"
          >
            {t(subtext)}
          </AText>
        </Box>
        <Button
          className={styles.button}
          size="m"
          actionType="color1"
          component={LocalizedLink}
          to={home}
          intent="secondary"
        >
          {t(buttonText)}
        </Button>
      </Box>
    </>
  );
};
