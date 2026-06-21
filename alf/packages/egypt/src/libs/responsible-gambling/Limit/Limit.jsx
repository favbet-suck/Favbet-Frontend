import { PersonalOfficeWrapper } from '@namespace/account';
import {
  LimitConfirmationDialog,
  limitsDefaultValues,
  LimitTurnOffConfirmDialog
} from '@namespace/responsible-gambling';
import { ConfirmationDates } from './components/ConfirmationDates';
import { MainPage } from './components/MainPage';

import styles from './index.module.css';

const BUTTONS_PROPS = {
  submit: { intent: 'secondary', actionType: 'color1' },
  cancel: { intent: 'primary', actionType: 'color1', className: styles.button }
};

const Limit = ({
  type,
  currency,
  isSaving,
  isLoaded,
  futureLimit,
  mgaCurrency,
  pendingLimit,
  currentLimit,
  isFormEnabled,
  isShowConfirmation,
  isShowTurnedOffInfo,
  isFutureLimitedCancelled,
  isShowTurnOffConfirmDialog,
  handleSave,
  handleSaveCancel,
  handleSaveSubmit,
  handleTurnOffCancel,
  handleTurnOffSubmit,
  handleActivationToggle
}) => {
  return (
    <PersonalOfficeWrapper
      className={styles.content}
      wrapperClassName={styles.wrapper}
    >
      {!isShowTurnOffConfirmDialog && !isShowConfirmation && (
        <MainPage
          type={type}
          isShowTurnedOffInfo={isShowTurnedOffInfo}
          isFormEnabled={isFormEnabled}
          onActivationToggle={handleActivationToggle}
          currentLimit={currentLimit}
          isSaving={isSaving}
          futureLimit={isFutureLimitedCancelled ? null : futureLimit}
          futureLimitDefaultValues={limitsDefaultValues}
          onSave={handleSave}
          currency={mgaCurrency || currency}
          isLoaded={isLoaded}
        />
      )}

      {isShowConfirmation && (
        <LimitConfirmationDialog
          type={type}
          limitData={pendingLimit}
          buttonsProps={BUTTONS_PROPS}
          currency={mgaCurrency || currency}
          handleAccept={handleSaveSubmit}
          handleCancel={handleSaveCancel}
        >
          <ConfirmationDates
            type={type}
            limitData={pendingLimit}
            currency={mgaCurrency || currency}
          />
        </LimitConfirmationDialog>
      )}

      {isShowTurnOffConfirmDialog && (
        <LimitTurnOffConfirmDialog
          type={type}
          classNames={{
            titleClassName: styles.title
          }}
          onSubmit={handleTurnOffSubmit}
          onCancel={handleTurnOffCancel}
        />
      )}
    </PersonalOfficeWrapper>
  );
};

export default Limit;
