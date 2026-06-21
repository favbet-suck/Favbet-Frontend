import { AText, Box } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import { cookieManagementActions } from '../../store';

import styles from './index.module.css';

const { SET_SHOW_DECLARATION } = cookieManagementActions;

const INFO_BLOCKS = ['info1', 'info2', 'info3', 'info4'];

export const InfoContent = () => {
  const { t } = useI18n();

  const { push } = useHistory();

  const { cookieDeclaration } = useGeneralRoutes();

  const onDeclaration = () => {
    SET_SHOW_DECLARATION(false);

    push(cookieDeclaration);
  };

  return (
    <Box direction="column" gap="m">
      {INFO_BLOCKS.map((info) => (
        <AText
          key={info}
          component="p"
          color="po_txt_color_1"
          size="m"
          data-testid={`info-block-${info}`}
        >
          {t(`cookieManagement.content.${info}`)}
        </AText>
      ))}
      <AText
        component="p"
        color="po_txt_color_1"
        size="m"
        data-testid="info-block-5"
      >
        {t('cookieManagement.content.info5.1')}
        <AText
          color="txt_link"
          className={styles.cookie}
          onClick={onDeclaration}
          data-testid="cookie-declaration-link"
        >
          {t('cookieManagement.content.info.cookieDeclaration')}
        </AText>
        {t('cookieManagement.content.info5.2')}
      </AText>
    </Box>
  );
};
