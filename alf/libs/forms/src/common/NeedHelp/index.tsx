import { AText, Box } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

type NeedHelpProps = {
  'data-role'?: string;
  needHelpText: string;
  wrapperClassName: string;
};

const NeedHelp = ({
  'data-role': dataRole,
  needHelpText,
  wrapperClassName
}: NeedHelpProps) => {
  const { t } = useI18n();
  const { needHelpSection } = useGeneralRoutes();

  return (
    <Box
      data-role={dataRole}
      align="center"
      justify="center"
      margin="0"
      className={wrapperClassName}
    >
      <Icon
        className={styles.icon}
        name="icons/general/state/info2"
        color="state_info"
        size="s"
      />
      <LocalizedLink to={needHelpSection}>
        <AText
          data-role="withdraw-bonus-notification-text"
          color="state_info"
          breed="R"
          size="m"
        >
          {t(needHelpText)}
        </AText>
      </LocalizedLink>
    </Box>
  );
};

export default NeedHelp;
