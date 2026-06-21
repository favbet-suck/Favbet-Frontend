import { FC } from 'react';
import { InfoMessage, ToggleCheckbox } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { PERIODS, SELF_EXCLUSION_FORM_TYPE } from '../../../../constants';
import {
  SelfExclusionData,
  SelfExclusionFormData,
  SelfExclusionFormType,
  SelfExclusionLimits
} from '../../types';
import { Form } from '../Form';
import PeriodInfoMessage from './PeriodInfoMessage';

import styles from './index.module.css';

interface IProps {
  isFormEnabled: boolean;
  setFormEnable: (value: boolean) => void;
  formData: Partial<SelfExclusionFormData>;
  newExclusionData: Partial<SelfExclusionFormData>;
  submit: (value: SelfExclusionLimits, type?: SelfExclusionFormType) => void;
  isEditable: boolean;
  limitRecord: SelfExclusionData;
  periods: string[];
  isUpdateLimit: boolean;
}

export const MainPage: FC<IProps> = ({
  isFormEnabled,
  setFormEnable,
  newExclusionData,
  formData,
  submit,
  isEditable,
  limitRecord,
  periods = [],
  isUpdateLimit
}) => {
  const { t } = useI18n();

  return (
    <>
      <InfoMessage icon="info" className={styles.info}>
        {t('responsibleGambling.exclusionLimit.section.infoMessage')}
      </InfoMessage>

      <ToggleCheckbox
        checked={isFormEnabled}
        onClick={() => setFormEnable(!isFormEnabled)}
        className={styles.toggle}
        disabled={!isEditable}
      />

      <Form
        onSubmit={submit}
        data={formData}
        isFormDisabled={!isFormEnabled || !isEditable}
        isEditable={isEditable}
        periods={periods}
      />

      <PeriodInfoMessage limit={limitRecord} />
      {isUpdateLimit && (
        <>
          {formData.period !== PERIODS.INDEFINITE && (
            <Form
              onSubmit={(data) => submit(data, SELF_EXCLUSION_FORM_TYPE.UPDATE)}
              data={newExclusionData}
              isFormDisabled={false}
              isEditable={true}
              periods={periods}
              repeatForm={true}
            />
          )}
        </>
      )}
    </>
  );
};
