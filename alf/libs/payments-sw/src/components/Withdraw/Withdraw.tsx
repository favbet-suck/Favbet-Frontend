import { FC, useCallback, useEffect, useMemo, useState } from 'react';
import { get, isNil } from 'lodash-es';
import { isEmpty } from 'ramda';
import {
  EmptyProfile as DefaultEmptyProfile,
  useVerifyDocuments
} from '@namespace/account';
import { bonusesActions, useActiveBsWithdrawBonus } from '@namespace/bonuses';
import { useOtherSettings } from '@namespace/cms';
import { useUserSettings } from '@namespace/common';
import { LocalizedRedirect } from '@namespace/i18n';
import { IS_TELEGRAM } from '@namespace/telegram-app';
import { useThemeComponents } from '@namespace/themes';
import { SHORT_REGISTER_USER_DATA } from '@namespace/user';
import {
  useAccountStatuses,
  useMainDocument,
  useUserOptions,
  useUserStore
} from '@namespace/user/src/store';
import { FirstDepositInfoMessage } from '../../common/FirstDepositInfoMessage';
import { PaymentsView } from '../../common/PaymentsView';
import { WithdrawResult } from '../../common/WithdrawResult';
import { EXCLUDED_PAYMENTS, PAYMENT_TYPES } from '../../constants';
import {
  useAtw,
  useVerifyUrl,
  useWithdraw,
  useWithdrawHandlers
} from '../../hooks';
import { usePaymentMode } from '../../hooks/usePaymentMode';
import {
  paymentsActions,
  STORE_PROPS,
  useGetPaymentSystemsByType,
  usePaymentsStore
} from '../../store';
import { FormMethods } from '../../types/formMethods';
import { HandleWithdraw } from '../../types/withdraw';
import { getKeyByServiceId } from '../../utils/getKeyByServiceId';
import { getWithdrawForm } from './utils/getWithdrawForm';
import PreWagerConfirmModal from './PreWagerConfirmModal';
import { UnverifiedUserWithdrawScreen as DefaultUnverifiedUserWithdrawScreen } from './UnverifiedUserWithdrawScreen';
import UploadINNModal from './UploadINNModal';

type WithdrawProps = {
  id: string;
};

const {
  ACTIVE_SERVICE_ID,
  ACTIVE_PAYMENT_TYPE,
  IS_PAYMENT_SERVICES_LOADED,
  ACTIVE_PAYMENT_METHOD_ID,
  IS_PAYMENT_METHODS_LOADED,
  PAYMENT_METHODS
} = STORE_PROPS;
const { SET_ACTIVE_PAYMENT_TYPE } = paymentsActions;
const { FETCH_ACTIVE_WITHDRAW_BONUSES } = bonusesActions;

export const Withdraw: FC<WithdrawProps> = () => {
  const [openINNModal, setOpenINNModal] = useState(false);
  const [showPreWagerModal, setShowPreWagerModal] = useState(false);
  const [currentFormData, setCurrentFormData] = useState({});
  const {
    isDefaultRegisteredUser,
    pin = '',
    question
  } = useUserStore(['isDefaultRegisteredUser', 'pin', 'question']);
  const activeWagerBonus = useActiveBsWithdrawBonus();
  const { isPaymentMethodMode } = usePaymentMode();

  const document = useMainDocument();
  const { verified = false } = document;
  const { nipRejection } = useUserOptions(['nipRejection']);
  const {
    isAdditionalInformationRequired,
    isNotVerified,
    isPassportInVerification
  } = useAccountStatuses();
  const {
    activeServiceId,
    activePaymentType,
    isPaymentServicesLoaded,
    activePaymentMethodId,
    paymentMethods,
    isPaymentMethodsLoaded
  } = usePaymentsStore([
    ACTIVE_SERVICE_ID,
    ACTIVE_PAYMENT_TYPE,
    IS_PAYMENT_SERVICES_LOADED,
    ACTIVE_PAYMENT_METHOD_ID,
    IS_PAYMENT_METHODS_LOADED,
    PAYMENT_METHODS
  ]);
  const paymentsServices = useGetPaymentSystemsByType();

  const otherSettings = useOtherSettings();
  const payments = get(otherSettings, 'payments', {});
  const {
    isWithdrawNeedVerifiedDocuments = false,
    isWithdrawUnverified = false,
    withdrawAdditionalKey = '',
    shouldShowAmountCurrency = false,
    isNeedPaymentMethodsCarouselWithdraw = true,
    isNeedWithdrawInfoMessage = true,
    isNeedPaymentsServicesCheck = false,
    isNeedUnverifiedUserWithdrawScreen = false,
    isExtraSpaceForDepositWithdrawPage = false,
    isINNUploadRequired
  } = payments;
  const userSettings = useUserSettings();
  const { isAtwReady, atwInfo, refetchAtw, validateAtwLimit } = useAtw();

  const isNeedFirstDepositMessage = useMemo(() => {
    if (isPaymentMethodMode) {
      return (
        isPaymentMethodsLoaded &&
        isEmpty(paymentMethods) &&
        isNeedPaymentsServicesCheck
      );
    }
    return (
      isPaymentServicesLoaded &&
      isEmpty(paymentsServices) &&
      isNeedPaymentsServicesCheck
    );
  }, [
    isNeedPaymentsServicesCheck,
    isPaymentMethodMode,
    isPaymentMethodsLoaded,
    isPaymentServicesLoaded,
    paymentMethods,
    paymentsServices
  ]);

  const Form = useMemo(
    () =>
      getWithdrawForm({
        isPaymentMethodMode,
        activePaymentType,
        activePaymentMethodId,
        activeServiceId,
        paymentMethods,
        paymentsServices,
        isNeedFirstDepositMessage
      }),
    [
      isPaymentMethodMode,
      activePaymentType,
      activePaymentMethodId,
      activeServiceId,
      paymentMethods,
      paymentsServices,
      isNeedFirstDepositMessage
    ]
  );

  const { onWithdraw, resultData, setResultData, isFetching } = useWithdraw();

  const {
    EmptyProfile = DefaultEmptyProfile,
    UnverifiedUserWithdrawScreen = DefaultUnverifiedUserWithdrawScreen
  } = useThemeComponents();

  const getVerifyUrl = useVerifyUrl();
  const { isIdCardVerified } = useVerifyDocuments();

  useEffect(() => {
    SET_ACTIVE_PAYMENT_TYPE(PAYMENT_TYPES.WITHDRAW);
  }, []);

  const { handleSuccess, handleError: onError } = useWithdrawHandlers();

  const handleWithdraw: HandleWithdraw = useCallback(
    async (data, { methods, isPreWagerCancelConfirmed, showMsg }) => {
      const shouldShowINNModal =
        isINNUploadRequired && !isIdCardVerified && !pin && !nipRejection;

      if (shouldShowINNModal) {
        setOpenINNModal(true);
        return;
      }

      setCurrentFormData(data);

      if (
        !isNil(activeWagerBonus) &&
        !isEmpty(activeWagerBonus) &&
        !isPreWagerCancelConfirmed
      ) {
        setShowPreWagerModal(true);
        return;
      }

      setShowPreWagerModal(false);

      const { setValue = () => {}, setError = () => {} } = methods;

      if (isAtwReady && data.amount) {
        const isValid = await validateAtwLimit({
          amount: data.amount,
          setError
        });
        if (!isValid) {
          return;
        }
      }

      const resetAmount = () => setValue('amount', '');
      const onSuccess = async () => {
        handleSuccess({ showMsg, resetAmount });
        await refetchAtw();
        setTimeout(() => FETCH_ACTIVE_WITHDRAW_BONUSES(), 1000); // backend doesn't have time to update data after withdrawal
      };

      await onWithdraw(data, onSuccess, onError);
    },
    [
      isIdCardVerified,
      pin,
      nipRejection,
      isAtwReady,
      onWithdraw,
      onError,
      handleSuccess,
      activeWagerBonus,
      isINNUploadRequired
    ]
  );

  const handleINNClose = useCallback(() => {
    setOpenINNModal(false);
  }, []);

  const handlePreWagerModalClose = useCallback(() => {
    setShowPreWagerModal(false);
  }, []);

  const isCustomDefaultRegistrated =
    userSettings.enableSecretQuestionMissingCheck &&
    ['null', SHORT_REGISTER_USER_DATA.secretQuestion].includes(question);

  const shouldShowEmptyProfile =
    !isWithdrawUnverified &&
    (isCustomDefaultRegistrated || isDefaultRegisteredUser);

  const isNotVerifiedUser =
    !verified ||
    isNotVerified ||
    isPassportInVerification ||
    isAdditionalInformationRequired;

  if (isNeedUnverifiedUserWithdrawScreen && isNotVerifiedUser) {
    return <UnverifiedUserWithdrawScreen />;
  }

  if (shouldShowEmptyProfile) {
    return <EmptyProfile />;
  }

  if (!verified && isWithdrawNeedVerifiedDocuments && !IS_TELEGRAM) {
    const url = getVerifyUrl();
    if (url) {
      return <LocalizedRedirect to={url} />;
    }
  }

  const keyByServiceId = getKeyByServiceId(activeServiceId as number);

  if (resultData && !EXCLUDED_PAYMENTS.includes(keyByServiceId)) {
    return <WithdrawResult data={resultData} setResultData={setResultData} />;
  }

  return (
    <PaymentsView
      additionalPaymentKey={withdrawAdditionalKey}
      isNeedInfoMessage={isNeedWithdrawInfoMessage}
      isNeedPaymentMethodsCarousel={isNeedPaymentMethodsCarouselWithdraw}
      isExtraSpaceForDepositWithdrawPage={isExtraSpaceForDepositWithdrawPage}
      isAtw={isAtwReady}
    >
      {openINNModal && <UploadINNModal onClose={handleINNClose} />}
      {showPreWagerModal && (
        <PreWagerConfirmModal
          onConfirm={() =>
            handleWithdraw(currentFormData, {
              methods: {} as FormMethods,
              isPreWagerCancelConfirmed: true
            })
          }
          onClose={handlePreWagerModalClose}
        />
      )}
      {Form &&
        (Form === FirstDepositInfoMessage ? (
          <FirstDepositInfoMessage />
        ) : (
          <Form
            onWithdraw={handleWithdraw}
            resultData={resultData}
            isCreatingTransaction={isFetching}
            shouldShowAmountCurrency={shouldShowAmountCurrency}
            isAtw={isAtwReady}
            atwInfo={atwInfo}
          />
        ))}
    </PaymentsView>
  );
};

export default Withdraw;
