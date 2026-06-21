import { useRef } from 'react';
import clsx from 'clsx';
import {
  Close,
  GuestContentHeader,
  LeaveModal,
  Stepper
} from '@namespace/common';
import { useThemeComponents } from '@namespace/themes';
import NeedHelpSection from '../NeedHelpSection';
import { Support as DefaultSupport } from '../Support';

import styles from './index.module.css';

const GuestContent = ({
  config = {},
  onClose,
  popup,
  setPopup,
  componentsMap = {},
  classNames = {},
  onChangeStep,
  'data-role': dataRole = '',
  header,
  successMessage,
  defaultActiveStep,
  isShowHeaderBeforeStepLine,
  defaultFormData,
  overStepperComponent = null,
  isPageInPopup = false
}) => {
  const containerRef = useRef(null);

  const {
    steps = [],
    hideNeedHelpLabel = false,
    needHelpText = '',
    isShowSupport = false,
    isWithCloseButton = false,
    isNeedHandleLeave = false,
    isShowNeedHelp = false,
    isNewHeaderGuestSections = false,
    isShowCustomChat,
    isWithCloseButtonWrapper = false,
    hideGuestContentHeader = false
  } = config;
  const {
    container = '',
    formClassName = '',
    wrapperClassName = '',
    closeIconClassName = '',
    closeIconWrapperClassName = '',
    stepperWrapperClassName = '',
    ...stepsClassNames
  } = classNames;

  const { Support = DefaultSupport } = useThemeComponents();

  const CloseButtonRender = (
    <Close
      data-role={`${dataRole}-close-btn`}
      onClose={
        isNeedHandleLeave && !popup?.secondClick
          ? () =>
              setPopup((prevState) => ({
                ...prevState,
                isShowPopup: true
              }))
          : onClose
      }
      className={closeIconClassName}
    />
  );

  const shouldShowCloseButton = isWithCloseButton && !isNewHeaderGuestSections;

  return (
    <div ref={containerRef} className={clsx([styles.container, container])}>
      {popup?.isShowPopup && isNeedHandleLeave && (
        <LeaveModal
          onConfirm={() => {
            setPopup({
              isShowPopup: false,
              secondClick: true
            });
          }}
          onClose={() => {
            onClose();
            setPopup({
              isShowPopup: false,
              secondClick: false
            });
          }}
        />
      )}
      <div
        className={clsx([
          styles.wrapper,
          isShowSupport && styles.withSupport,
          wrapperClassName
        ])}
      >
        {isNewHeaderGuestSections && !hideGuestContentHeader && (
          <GuestContentHeader
            title={header}
            onClose={
              isNeedHandleLeave && !popup?.secondClick
                ? () =>
                    setPopup((prevState) => ({
                      ...prevState,
                      isShowPopup: true
                    }))
                : onClose
            }
          />
        )}

        {shouldShowCloseButton &&
          (isWithCloseButtonWrapper ? (
            <div className={closeIconWrapperClassName}>{CloseButtonRender}</div>
          ) : (
            CloseButtonRender
          ))}
        {overStepperComponent}
        <Stepper
          config={config}
          stepsMap={steps}
          componentsMap={componentsMap}
          header={header}
          onChangeStep={onChangeStep}
          stepsClassNames={{
            ...stepsClassNames,
            wrapperClassName: stepsClassNames.stepWrapper,
            formClassName: clsx([styles.form, formClassName]),
            inputWithoutLabel: styles.inputWithoutLabel,
            stepperWrapperClassName: clsx([
              stepperWrapperClassName,
              isShowSupport && !isShowNeedHelp && styles.stepperBottomPadding
            ])
          }}
          isShowHeaderBeforeStepLine={isShowHeaderBeforeStepLine}
          successMessage={successMessage}
          defaultActiveStep={defaultActiveStep}
          defaultFormData={defaultFormData}
          scrollElement={isPageInPopup ? containerRef.current : undefined}
        />
        {isShowNeedHelp && (
          <NeedHelpSection
            data-role={`${dataRole}-need-help`}
            linkText={needHelpText}
          />
        )}

        {isShowSupport && (
          <Support
            data-role={dataRole}
            hideNeedHelpLabel={hideNeedHelpLabel}
            isShowCustomChat={isShowCustomChat}
          />
        )}
      </div>
    </div>
  );
};

export default GuestContent;
