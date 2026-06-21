import { FC } from 'react';
import clsx from 'clsx';
import { Box, InfoMessage } from '@alf/uikit';
import { FormBuilder } from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { Header } from '../FormHeader';
import { FormMethods, IMaxSessionTime } from '../types';

import styles from './index.module.css';

interface IProps {
  onToggle: false | (() => void);
  isActive: boolean;
  onSubmit: (value: IMaxSessionTime) => void;
  formMethods: FormMethods;
  componentsList: Record<string, unknown>[];
}

export const MainContent: FC<IProps> = ({
  onToggle,
  isActive,
  onSubmit,
  formMethods,
  componentsList
}) => {
  const { t } = useI18n();

  return (
    <>
      <InfoMessage icon="info" className={styles.info}>
        {t('responsibleGambling.realityCheck.section.infoMessage')}
      </InfoMessage>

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
