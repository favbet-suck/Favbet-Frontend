import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { FormBuilder } from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { ProfileInfoMessage } from '../../../../../components/ProfileInfoMessage';
import { Header } from '../Header';

import styles from './index.module.css';

export const MainContent = ({
  onToggle,
  isActive,
  onSubmit,
  formMethods,
  componentsList
}) => {
  const { t } = useI18n();

  return (
    <>
      <ProfileInfoMessage
        classNames={{ wrapperClassName: styles.info }}
        label={t('responsibleGambling.realityCheck.section.infoMessage')}
      />

      <Box direction="column">
        <Header checked={isActive} {...(onToggle ? { onToggle } : {})} />
        <FormBuilder
          onSubmit={onSubmit}
          formMethods={formMethods}
          components={componentsList}
          wrapperClassName={clsx(styles.form, {
            [styles.disabled]: !isActive
          })}
        />
      </Box>
    </>
  );
};
