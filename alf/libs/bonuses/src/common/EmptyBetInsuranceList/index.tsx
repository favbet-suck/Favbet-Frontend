import { AText, Box } from '@alf/uikit';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';

import styles from './index.module.css';

export const EmptyBetInsuranceList = () => {
  const { betInsurance } = useGeneralRoutes();
  const { t } = useI18n();

  const { hideBonusDetailsOffer = true } = useOtherSettings();

  return (
    <Box
      className={styles.betInsuranceWrapper}
      direction="column"
      justify="center"
      align="center"
    >
      <Box
        className={styles.betInsuranceDescription}
        direction="column"
        align="center"
        margin="0 0 xl 0"
      >
        <Image
          className={styles.betInsuranceIcon}
          name="general/bonus"
          alt=""
        />
        <AText
          className={styles.betInsuranceText}
          breed="BU"
          size="xl"
          color="po_txt_color_3"
          align="center"
        >
          {t('web.account.bonuscard.betinsurance.title')}
        </AText>
        <Box direction="column">
          <AText
            className={styles.infoText}
            breed="R"
            size="m"
            color="po_txt_color_3"
          >
            {t('web.account.bonuscard.betinsurance.info')}
          </AText>

          {!hideBonusDetailsOffer && (
            <Box margin="s 0 0 0">
              <AText breed="R" size="m" color="po_txt_color_3">
                {t('web.account.bonuscard.betinsurance.info2')}
              </AText>
              <LocalizedLink className={styles.link} to={betInsurance}>
                <AText color="accent_color_4" breed="R" size="m">
                  {t('web.account.bonuscard.betinsurance.link')}
                </AText>
              </LocalizedLink>
            </Box>
          )}
        </Box>
      </Box>
      <AText breed="RU" size="m" color="po_txt_color_3" align="center">
        {t('web.account.bonuscard.betinsurance.emptyList')}
      </AText>
    </Box>
  );
};
