import { AText, Box, Link } from '@alf/uikit';
import { useGeneralRoutes, useResponsibleGamblingV2 } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';

import styles from './index.module.css';

const Alternative = () => {
  const { t } = useI18n();
  const { gamingActivity, responsibleGambling } = useGeneralRoutes();
  const { isResponsibleGamblingV2 } = useResponsibleGamblingV2();
  const redirectUrl = isResponsibleGamblingV2
    ? responsibleGambling
    : gamingActivity;

  return (
    <Box className={styles.alternative} display="block">
      <AText breed="R" size="l" color="line_txt_3">
        {`${t(
          'web.responsiblegambling.simplifiedinterface.additionalinfo_1'
        )} `}
      </AText>
      <AText component="u" breed="B" size="l" color="po_txt_color_1">
        <Link to={redirectUrl} Component={LocalizedLink}>
          {t('web.responsiblegambling.simplifiedinterface.additionalinfo_2')}
        </Link>
      </AText>
    </Box>
  );
};

export default Alternative;
