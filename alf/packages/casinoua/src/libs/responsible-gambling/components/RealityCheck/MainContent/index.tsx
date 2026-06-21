import { Box, InfoMessage } from '@alf/uikit';
import { FormBuilder } from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { FormMethods, IMaxSessionTime } from '../types';

import styles from '../index.module.css';

type MainContentProps = {
  onSubmit: (value: IMaxSessionTime) => void;
  formMethods: FormMethods;
  componentsList: { [key: string]: unknown }[];
};

const MainContent = ({
  onSubmit,
  formMethods,
  componentsList
}: MainContentProps) => {
  const { t } = useI18n();

  return (
    <>
      <InfoMessage color="txt_color_1" className={styles.info}>
        {t('responsibleGambling.realityCheck.section.infoMessage')}
      </InfoMessage>

      <Box direction="column">
        <FormBuilder
          onSubmit={onSubmit}
          formMethods={formMethods}
          components={componentsList}
        />
      </Box>
    </>
  );
};

export default MainContent;
