import { FC, useCallback, useRef } from 'react';
import { xor } from 'lodash-es';
import { Box, Overlay } from '@alf/uikit';
import { useFixScroll, useScrollWithShadow } from '@namespace/common';
import { COOKIE_MANAGEMENT_TYPES } from '@namespace/helpers';
import { useI18nStore } from '@namespace/i18n';
import { cookieManagementActions } from '../../store';
import { CookieManagementType, CookieTypes } from '../../types';
import { CookieManagementButtons } from '../CookieManagementButtons';
import { Header } from '../Header';
import { ScrollContent } from '../ScrollContent';

import styles from './index.module.css';

const { SET_COOKIE_MANAGEMENT_TYPE } = cookieManagementActions;

type CookieManagementModalProps = {
  cookieTypes: CookieTypes;
  isStrictMode: boolean;
  fixScrollDeps?: boolean;
  customizeCookie: boolean;
  selectionCookies: string[];
  onCloseModal?: () => void;
  setSelectionCookies: (callback: (state: string[]) => string[]) => void;
  onCustomizeCookieClick: () => void;
};

export const CookieManagementModal: FC<CookieManagementModalProps> = ({
  cookieTypes,
  isStrictMode,
  fixScrollDeps,
  customizeCookie,
  selectionCookies,
  setSelectionCookies,
  onCustomizeCookieClick,
  onCloseModal = () => {}
}) => {
  const language = useI18nStore('language');

  const contentRef = useRef<HTMLDivElement>(null);

  useFixScroll('cookieManagementContent', contentRef, fixScrollDeps);

  const { shadowBottom, onScrollHandler, clickOnList } =
    useScrollWithShadow(contentRef);

  const onUseOnlyNecessaryClick = useCallback(() => {
    SET_COOKIE_MANAGEMENT_TYPE(
      COOKIE_MANAGEMENT_TYPES.NECESSARY as CookieManagementType,
      null
    );
  }, [SET_COOKIE_MANAGEMENT_TYPE]);

  const onAllowAllClick = useCallback(() => {
    SET_COOKIE_MANAGEMENT_TYPE(
      Object.keys(cookieTypes).join(',') as CookieManagementType,
      language
    );
  }, [cookieTypes, language, SET_COOKIE_MANAGEMENT_TYPE]);

  const onAllowSelectionClick = useCallback(() => {
    const lang = selectionCookies.includes(COOKIE_MANAGEMENT_TYPES.FUNCTIONAL)
      ? language
      : null;
    SET_COOKIE_MANAGEMENT_TYPE(
      selectionCookies.join(',') as CookieManagementType,
      lang
    );
  }, [selectionCookies, language, SET_COOKIE_MANAGEMENT_TYPE]);

  const onSetSelectionCookies = useCallback(
    (type: string) => {
      setSelectionCookies((state) => xor(state, [type]));
    },
    [setSelectionCookies]
  );

  return (
    <Overlay
      classNames={{ wrapperClass: styles.overlay }}
      data-testid="cookie-management-modal"
    >
      <Box justify="center" align="center" data-testid="modal-container">
        <Box
          className={styles.popup}
          direction="column"
          data-testid="modal-popup"
        >
          <Header onCloseModal={onCloseModal} isStrictMode={isStrictMode} />
          <ScrollContent
            ref={contentRef}
            onScrollHandler={onScrollHandler}
            clickOnList={clickOnList}
            customizeCookie={customizeCookie}
            cookieTypes={cookieTypes}
            setSelectionCookies={onSetSelectionCookies}
            selectionCookies={selectionCookies}
          />
          <CookieManagementButtons
            shadowBottom={shadowBottom}
            onCustomizeCookieClick={onCustomizeCookieClick}
            onAllowAllClick={onAllowAllClick}
            onUseOnlyNecessaryClick={onUseOnlyNecessaryClick}
            onAllowSelectionClick={onAllowSelectionClick}
            customizeCookie={customizeCookie}
          />
        </Box>
      </Box>
    </Overlay>
  );
};
