import { AText, Box, Link } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';

import styles from './index.module.css';

const ResponsibleGamingLink = ({
  componentType = '',
  showResponsibleGamingLink = true
}) => {
  const { t } = useI18n();
  const { responsibleGaming } = useGeneralRoutes();

  return (
    <Box className={styles.wrapper}>
      <AText breed="R" size="s" color="po_txt_color_3">
        {t(`responsibleGambling.${componentType}.infoMessage.part1`)}
      </AText>
      <Link
        Component={LocalizedLink}
        to={responsibleGaming}
        breed="B"
        size="s"
        color="po_txt_color_3"
      >
        {` ${t(`responsibleGambling.${componentType}.infoMessage.link`)} `}
      </Link>
      {showResponsibleGamingLink && (
        <AText breed="R" size="s" color="po_txt_color_3">
          {t(`responsibleGambling.${componentType}.infoMessage.part2`)}
        </AText>
      )}
    </Box>
  );
};

export default ResponsibleGamingLink;
