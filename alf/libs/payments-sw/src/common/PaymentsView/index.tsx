import { FC, type JSX, useContext, useEffect, useMemo } from 'react';
import clsx from 'clsx';
import { isUndefined } from 'lodash-es';
import { Box, InfoMessage, Overlay } from '@alf/uikit';
import {
  DOCUMENT_STATUSES,
  PersonalOfficeWrapper,
  useStatuses
} from '@namespace/account';
import { PageContext, useOtherSettings } from '@namespace/cms';
import { CommonLoader } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { useGetThemeConfig } from '@namespace/themes';
import { useUserStore } from '@namespace/user/src/store';
import { CRYPTO_SIDS, PAYMENT_TYPES } from '../../constants';
import { useGetPaymentMethodsByType } from '../../hooks/useGetPaymentMethodsByType';
import { useIsRedirectedAfterMicrotransaction } from '../../hooks/useIsRedirectedAfterMicrotransaction';
import { usePaymentMode } from '../../hooks/usePaymentMode';
import {
  paymentsActions,
  STORE_PROPS,
  useGetPaymentService,
  useGetPaymentSystemsByType,
  usePaymentsStore
} from '../../store';
import { isPaymentSystemInBalancer } from '../../utils/isPaymentSystemInBalancer';
import { isServiceIdInPaymentServices } from '../../utils/isServiceIdInPaymentServices';
import { PaymentCarousel } from '../PaymentCarousel';
import { PaymentSimpleCarousel } from '../PaymentSimpleCarousel';
import MandatoryLimitsInfoMessage from './common/MandatoryLimitsInfoMessage';
import { VerificationInfoBlock } from './common/VerificationInfoBlock';
import OUGTaxInfo from './OUGTaxInfo';

import styles from './index.module.css';

type PaymentsViewProps = {
  infoTextMessage?: string;
  children: JSX.Element | null | (JSX.Element | null | false)[];
  additionalPaymentKey?: string;
  isNeedPaymentMethodsCarousel?: boolean;
  isNeedInfoMessage?: boolean;
  isExtraSpaceForDepositWithdrawPage?: boolean;
  classNames?: {
    wrapperClassName?: string;
    wrapperContentClassName?: string;
    mandatoryLimitsContainerClassName?: string;
  };
  isAtw?: boolean;
};

const {
  ACTIVE_SERVICE_ID,
  IS_PAYMENT_SERVICES_LOADED,
  ACTIVE_PAYMENT_TYPE,
  ACTIVE_PAYMENT_METHOD_ID,
  IS_PAYMENT_METHODS_LOADED
} = STORE_PROPS;

const {
  SET_ACTIVE_SERVICE,
  GET_IS_FIRST_DEPOSIT_DONE,
  SET_ACTIVE_PAYMENT_METHOD
} = paymentsActions;

const userStatusWithoutVerificationBlock = [
  DOCUMENT_STATUSES.VERIFIED,
  DOCUMENT_STATUSES.REPEATED_VERIFICATION_REQUIRED
];

/**
 * Common view for both payment types
 * @param {('deposit'|'withdraw')} paymentType
 * @returns {JSX.Element}
 * @constructor
 */
export const PaymentsView: FC<PaymentsViewProps> = ({
  children,
  infoTextMessage = '',
  additionalPaymentKey = '',
  isNeedPaymentMethodsCarousel = true,
  isNeedInfoMessage = true,
  isExtraSpaceForDepositWithdrawPage = false,
  classNames = {
    wrapperClassName: '',
    wrapperContentClassName: '',
    mandatoryLimitsContainerClassName: ''
  },
  isAtw = false
}) => {
  const {
    page = {}
  }: {
    page?: {
      pageConfig?: {
        showOUGTaxInfo?: boolean;
      };
    };
  } = useContext(PageContext); // TODO: remove types onse they will be added to the store
  const { pageConfig = {} } = page;
  const { showOUGTaxInfo = false } = pageConfig;
  const {
    wrapperClassName = '',
    wrapperContentClassName = '',
    mandatoryLimitsContainerClassName = ''
  } = classNames;

  const { isRedirectedAfterMicrotransaction } =
    useIsRedirectedAfterMicrotransaction();
  const {
    payments = {},
    isShowVerificationInfoBlockOnDepositPage = false,
    paymentsViewAdditionalInfoMessage = {}
  } = useOtherSettings();
  const { balanceCarouselType } = payments;
  const { enabled: showMessage = false, messagesList = [] } =
    paymentsViewAdditionalInfoMessage;
  const { t } = useI18n();
  const {
    activeServiceId: serviceId,
    isPaymentServicesLoaded,
    activePaymentType,
    activePaymentMethodId,
    isPaymentMethodsLoaded
  } = usePaymentsStore([
    ACTIVE_SERVICE_ID,
    IS_PAYMENT_SERVICES_LOADED,
    ACTIVE_PAYMENT_TYPE,
    ACTIVE_PAYMENT_METHOD_ID,
    IS_PAYMENT_METHODS_LOADED
  ]);
  const { documentStatusFormatStatus: userStatus, isNeedSetupLimits } =
    useStatuses();
  const userId = useUserStore('id');

  const isRGLimitsEnabled = !isUndefined(isNeedSetupLimits);

  const isCryptoSid = CRYPTO_SIDS.includes(serviceId as number);

  const paymentsServices = useGetPaymentSystemsByType();
  const paymentMethods = useGetPaymentMethodsByType();
  const { isPaymentMethodMode } = usePaymentMode();

  const { limits, showAdditionalInfoMessage = true } =
    useGetPaymentService(activePaymentType);

  const { max: maxDeposit } = limits ?? {};

  const {
    wrapperCarousel = {},
    extraConfig = {},
    additionalMessage,
    infoMessageStyle,
    classNames: paymentsViewThemeClassNames = {}
  } = useGetThemeConfig('PaymentsView');

  const {
    responsiveSlideWidth = false,
    slideClassName = '',
    slideNameBreed = ''
  } = useGetThemeConfig('PaymentSimpleCarousel');

  const {
    needInfoIcon = true,
    infoStyles = {},
    infoIconColor = '',
    infoTextColor = '',
    infoIconSize = 's',
    infoTextSize = '',
    infoTextBreed = '',
    infoClassName = '',
    infoMessageBottomSpace = '',
    className: infoMessageThemeClassName
  } = useGetThemeConfig('InfoMessage');

  const infoMessages = useMemo(() => {
    if (!activePaymentType) {
      return [];
    }

    const defaultMessage = `personalOffice.balance.sw.${activePaymentType}.forms.attentionMessage`;

    if (!showMessage || !messagesList.length || !serviceId) {
      return [defaultMessage];
    }

    const additionalMessages =
      messagesList.find(
        (msg: { serviceId: number; messages: string[] }) =>
          msg.serviceId === serviceId
      )?.messages || [];

    return [defaultMessage, ...additionalMessages];
  }, [showMessage, messagesList, serviceId, activePaymentType]);

  useEffect(() => {
    GET_IS_FIRST_DEPOSIT_DONE(userId);
  }, []);

  useEffect(() => {
    if (isPaymentMethodMode) {
      const isActivePaymentIdAvailable = !!paymentMethods.find(
        ({ paymentMethodId }) => paymentMethodId === activePaymentMethodId
      );

      if (
        (!isActivePaymentIdAvailable || !activePaymentMethodId) &&
        paymentMethods.length
      ) {
        const { paymentMethodId, tokenServiceId } = paymentMethods[0];
        SET_ACTIVE_PAYMENT_METHOD({
          paymentMethodId,
          tokenServiceId
        });
      }

      return;
    }

    const hasServices = !!paymentsServices?.length;

    const isActiveIdAvailable = isServiceIdInPaymentServices(
      serviceId,
      paymentsServices
    );

    if ((!serviceId || !isActiveIdAvailable) && hasServices) {
      const paymentSystemFromBalancer = paymentsServices.find((paymentSystem) =>
        isPaymentSystemInBalancer(paymentSystem.serviceId)
      );

      if (isRedirectedAfterMicrotransaction && paymentSystemFromBalancer) {
        SET_ACTIVE_SERVICE(paymentSystemFromBalancer.serviceId);
      } else {
        SET_ACTIVE_SERVICE(paymentsServices[0]?.serviceId);
      }
    }
  }, [paymentsServices, serviceId, activePaymentMethodId]);

  const isWithdrawal = activePaymentType === PAYMENT_TYPES.WITHDRAW;
  const hasAdditionalInfoMessage =
    (additionalPaymentKey && showAdditionalInfoMessage) ||
    (isAtw && isWithdrawal);

  const isPaymentOptionsLoaded = useMemo(
    () =>
      isPaymentMethodMode ? isPaymentMethodsLoaded : isPaymentServicesLoaded,
    [isPaymentMethodMode, isPaymentMethodsLoaded, isPaymentServicesLoaded]
  );

  if (!isPaymentOptionsLoaded) {
    return (
      <Overlay>
        <CommonLoader />
      </Overlay>
    );
  }

  const defaultInfoMessageBottomSpace = isNeedInfoMessage ? 'm' : undefined;
  const hasMandatoryLimitsInfoMessage =
    isRGLimitsEnabled && maxDeposit === 0 && activePaymentType === 'deposit';

  const isVerificationBlockShown =
    isShowVerificationInfoBlockOnDepositPage &&
    !userStatusWithoutVerificationBlock.includes(userStatus);
  const isInfoMessagesShown =
    !isCryptoSid &&
    isNeedInfoMessage &&
    infoMessages.length &&
    activePaymentType;

  return (
    <Box
      component={PersonalOfficeWrapper}
      direction="column"
      className={clsx([
        isExtraSpaceForDepositWithdrawPage && styles.pageWrap,
        wrapperContentClassName,
        paymentsViewThemeClassNames.paymentsViewWrapper
      ])}
      wrapperClassName={clsx(
        wrapperClassName,
        paymentsViewThemeClassNames.POwrapper
      )}
    >
      <Box
        bottom={infoMessageBottomSpace || defaultInfoMessageBottomSpace}
        direction="column"
      >
        <Box padding={isCryptoSid ? 's' : ''} direction="column" gap="m">
          {hasMandatoryLimitsInfoMessage && (
            <Box className={mandatoryLimitsContainerClassName}>
              <MandatoryLimitsInfoMessage />
            </Box>
          )}
          {isVerificationBlockShown ? (
            <VerificationInfoBlock />
          ) : (
            isInfoMessagesShown && (
              <>
                {infoMessages.map((message: string) => (
                  <InfoMessage
                    key={message}
                    color={
                      needInfoIcon
                        ? infoTextColor
                        : 'var(--info-message-payment-color, var(--po_txt_color_3))'
                    }
                    {...(needInfoIcon
                      ? {
                          icon: 'info',
                          iconColor: infoIconColor,
                          iconWrapClassName: styles.iconWrap,
                          iconSize: infoIconSize,
                          size: infoTextSize,
                          breed: infoTextBreed
                        }
                      : {})}
                    className={clsx(
                      infoClassName || styles.infoMessage,
                      infoMessageThemeClassName
                    )}
                    style={infoStyles}
                  >
                    {t(infoTextMessage || message)}
                  </InfoMessage>
                ))}
              </>
            )
          )}
        </Box>
        {showOUGTaxInfo && (
          <Box left="ms">
            <OUGTaxInfo />
          </Box>
        )}
      </Box>
      {hasAdditionalInfoMessage && (
        <Box
          className={styles.additionalInfoBlock}
          bottom="m"
          style={additionalMessage}
        >
          <InfoMessage
            data-testid="additional-info-message"
            {...(needInfoIcon
              ? {
                  color: infoTextColor,
                  iconWrapClassName: styles.iconWrap
                }
              : {})}
            className={styles.infoMessage}
            color="var(--info-message-color, var(--notification_txt_color_1))"
            style={infoMessageStyle}
            breed="B"
          >
            {isAtw
              ? t('web.balance.withdrawal.atw.info')
              : t(
                  `personalOffice.balance.sw.additional.${additionalPaymentKey}.infoMessage`
                )}
          </InfoMessage>
        </Box>
      )}
      {isNeedPaymentMethodsCarousel &&
        (balanceCarouselType === 'simple' ? (
          <PaymentSimpleCarousel
            responsiveSlideWidth={responsiveSlideWidth}
            slideClassName={slideClassName}
            slideNameBreed={slideNameBreed}
          />
        ) : (
          <PaymentCarousel
            carouselWrapper={wrapperCarousel}
            extraConfig={extraConfig}
            className={paymentsViewThemeClassNames.paymentsCarousel}
          />
        ))}
      {children}
    </Box>
  );
};
