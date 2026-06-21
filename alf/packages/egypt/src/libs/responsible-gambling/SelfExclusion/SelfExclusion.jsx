import { AText } from '@alf/uikit';
import { PersonalOfficeWrapper } from '@namespace/account';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import {
  SelfExclusionConfirmation,
  SelfExclusionPopUp
} from '@namespace/responsible-gambling';
import { ConfirmationDates } from './components/ConfirmationDates';
import { MainPage } from './components/MainPage';

import styles from './index.module.css';

const SelfExclusion = ({
  periods,
  exclusion,
  isEditable,
  isFormEnabled,
  exclusionData,
  isShowConfirmation,
  excludeFromMaillists,
  isShowConfirmationPopUp,
  submit,
  handleCancel,
  handleAccept,
  setFormEnable,
  showConfirmPopUp
}) => {
  const { t } = useI18n();

  return (
    <PersonalOfficeWrapper
      className={styles.content}
      wrapperClassName={styles.wrapper}
    >
      {isShowConfirmation ? (
        <SelfExclusionConfirmation
          handleCancel={handleCancel}
          handleAccept={showConfirmPopUp}
          classNames={{
            text: styles.confirmationDialogText
          }}
        >
          <ConfirmationDates {...exclusionData} />
        </SelfExclusionConfirmation>
      ) : (
        <MainPage
          formData={{
            ...exclusionData,
            excludeFromMaillists
          }}
          isFormEnabled={isFormEnabled}
          isEditable={isEditable}
          setFormEnable={setFormEnable}
          submit={submit}
          periods={periods}
          limitRecord={exclusion}
        />
      )}
      {isShowConfirmationPopUp && (
        <SelfExclusionPopUp
          handleCancel={handleCancel}
          handleAccept={handleAccept}
          classNames={{
            modalDialog: styles.popUpDialog,
            wrapperClass: styles.popUpWrapper,
            modalDialogContent: styles.popUpContent
          }}
        >
          <Icon
            size="5xl"
            name="icons/general/alert/info"
            color="po_txt_color_1"
          />
          <AText align="center" color="po_txt_color_1" breed="B" size="l">
            {t(`responsibleGambling.exclusionLimit.lastConfirmDialog.text`)}
          </AText>
        </SelfExclusionPopUp>
      )}
    </PersonalOfficeWrapper>
  );
};

export default SelfExclusion;
