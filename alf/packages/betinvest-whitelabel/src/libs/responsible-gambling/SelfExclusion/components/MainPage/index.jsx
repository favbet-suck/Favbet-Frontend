import { AText, Box, ToggleCheckbox } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import {
  SelfExclusionForm,
  useSelfExclusionPeriod
} from '@namespace/responsible-gambling';
import { ProfileInfoMessage } from '../../../../../components/ProfileInfoMessage';

import styles from './index.module.css';

export const MainPage = ({
  isFormEnabled,
  setFormEnable,
  formData,
  submit,
  isEditable,
  limitRecord,
  periods = []
}) => {
  const { t } = useI18n();

  const period = useSelfExclusionPeriod(limitRecord);

  const { title, subtitle = '' } = period || {};

  const handleCheckboxClick = () => {
    setFormEnable(!isFormEnabled);
  };

  return (
    <>
      {period && (
        <ProfileInfoMessage type="warning" label={`${title} ${subtitle}`} />
      )}
      <ProfileInfoMessage label="responsibleGambling.exclusionLimit.section.infoMessage" />
      <Box align="center" justify="between" className={styles.toggleWrapper}>
        <AText breed="B">
          {t('responsibleGambling.exclusionLimit.checkbox.label')}
        </AText>
        <ToggleCheckbox
          disabled={!isEditable}
          checked={isFormEnabled}
          onClick={handleCheckboxClick}
        />
      </Box>
      <SelfExclusionForm
        headerProps={{
          breed: 'B',
          className: styles.formHeader
        }}
        labelClassName={styles.labelClassName}
        onSubmit={submit}
        data={formData}
        isFormDisabled={!isFormEnabled || !isEditable}
        isEditable={isEditable}
        periods={periods}
      />
    </>
  );
};
