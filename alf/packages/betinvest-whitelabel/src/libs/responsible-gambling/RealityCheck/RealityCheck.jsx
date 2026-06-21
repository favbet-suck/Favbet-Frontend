import { PersonalOfficeWrapper } from '@namespace/account';
import {
  RealityCheckTurnOffConfirmDialog,
  RealityCheckTurnOnConfirmDialog,
  useRealityCheckFormComponents
} from '@namespace/responsible-gambling';
import { ConfirmationDates } from './components/ConfirmationDates';
import { MainContent } from './components/MainContent';

import styles from './index.module.css';

const FORM_COMPONENTS_PROPS = {
  buttonsProps: {
    cancel: { intent: 'secondary', actionType: 'color1' }
  },
  amountInputProps: {
    placeholder: 'responsibleGambling.realityCheck.minutes.placeholder',
    classNames: { currencyClassName: styles.currency }
  }
};

const RealityCheck = ({
  isEdit,
  minValue,
  isActive,
  formMethods,
  periodToConfirm,
  isTurnOnConfirmOpen,
  isTurnOffConfirmOpen,
  hideRealityCheckSwitcher,
  handleSave,
  toggleIsEdit,
  cancelHandler,
  handleTurnOnCancel,
  handleTurnOnSubmit,
  handleTurnOffCancel,
  handleTurnOffSubmit,
  handleActivationToggle
}) => {
  const componentsList = useRealityCheckFormComponents({
    isEdit,
    isActive,
    minValue,
    onCancel: cancelHandler,
    onEdit: toggleIsEdit,
    ...FORM_COMPONENTS_PROPS
  });

  return (
    <PersonalOfficeWrapper
      className={styles.content}
      wrapperClassName={styles.wrapper}
    >
      {!isTurnOffConfirmOpen && !isTurnOnConfirmOpen && (
        <MainContent
          isActive={isActive}
          onSubmit={handleSave}
          formMethods={formMethods}
          componentsList={componentsList}
          {...(!hideRealityCheckSwitcher && {
            onToggle: handleActivationToggle
          })}
        />
      )}

      {isTurnOffConfirmOpen && (
        <RealityCheckTurnOffConfirmDialog
          onSubmit={handleTurnOffSubmit}
          onCancel={handleTurnOffCancel}
          classNames={{
            titleClassName: styles.turnOffTitle,
            textClassName: styles.turnOffText,
            buttonsClassName: styles.turnOffButtons
          }}
        />
      )}

      {isTurnOnConfirmOpen && (
        <RealityCheckTurnOnConfirmDialog
          onSubmit={handleTurnOnSubmit}
          onCancel={handleTurnOnCancel}
        >
          <ConfirmationDates period={periodToConfirm.current} />
        </RealityCheckTurnOnConfirmDialog>
      )}
    </PersonalOfficeWrapper>
  );
};

export default RealityCheck;
