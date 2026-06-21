import { FC } from 'react';
import { AText, Box, InfoMessage } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { SelfExclusionFormData, SelfExclusionLimits } from '../../types';
import { Form } from '../Form';

import styles from './index.module.css';

interface MainPageProps {
  formData: Partial<SelfExclusionFormData>;
  submit: (value: SelfExclusionLimits) => void;
  isEditable: boolean;
  limit: SelfExclusionLimits;
  periods: string[];
}

const MainPage: FC<MainPageProps> = ({
  formData,
  submit,
  isEditable,
  limit,
  periods = []
}) => {
  const { t } = useI18n();
  const { period } = limit;

  return (
    <>
      <InfoMessage className={styles.info} color="txt_color_1">
        {t('responsibleGambling.exclusionLimit.section.infoMessage')}
      </InfoMessage>
      <Form
        onSubmit={submit}
        data={formData}
        isFormDisabled={!isEditable}
        isEditable={isEditable}
        periods={periods}
      />
      <Box
        className={styles.textWrapper}
        flexGrow={1}
        gap="xs"
        justify="center"
        wrap={true}
      >
        {period ? (
          !isEditable &&
          Boolean(formData.activeTill) && (
            <>
              <AText breed="B" size="xl" color="txt_color_5">
                {t('responsibleGambling.exclusionLimit.finishDate')}
              </AText>
              <AText breed="B" size="xl" color="txt_color_5">
                {formData.activeTill}
              </AText>
            </>
          )
        ) : (
          <AText align="center" breed="B" size="l" color="txt_color_5">
            {t('responsibleGambling.exclusionLimit.finishDateIndefinite')}
          </AText>
        )}
      </Box>
    </>
  );
};

export default MainPage;
