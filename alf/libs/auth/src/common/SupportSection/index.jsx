import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { useThemeComponents } from '@namespace/themes';
import { Support as DefaultSupport } from '../Support';

import styles from './index.module.css';

const SupportSection = ({ hideNeedHelpLabel, className = '' }) => {
  const { Support } = useThemeComponents();
  if (Support) {
    return <Support hideNeedHelpLabel={hideNeedHelpLabel} />;
  }
  return (
    <Box
      justify="center"
      align="start"
      className={clsx([
        styles.supportContainer,
        !hideNeedHelpLabel && styles.supportContainerWithHeedHelp
      ])}
    >
      <DefaultSupport
        hideNeedHelpLabel={hideNeedHelpLabel}
        className={className}
      />
    </Box>
  );
};

export default SupportSection;
