import clsx from 'clsx';
import { isEmpty } from 'lodash-es';
import { Tabs } from '@alf/uikit';
import { useConfig, useOtherSettings } from '@namespace/cms';
import { LocalizedNavLink, useI18n, useLocation } from '@namespace/i18n';
import { LIMIT_TYPES } from '@namespace/responsible-gambling/src/constants';
import useLimits from '@namespace/responsible-gambling/src/hooks/useLimits';
import { useLoadIsPasswordDefined } from '@namespace/user';
import { useAccountStatuses, useUserStore } from '@namespace/user/src/store';
import { DOCUMENT_STATUSES } from '../../constants';
import { useStatuses } from '../../hooks';
import { makeOmitVerificationTab } from './utils/makeOmitVerificationTab';

import styles from './index.module.css';

const CHANGE_PASSWORD_TAB_TILE = 'changePassword';

const getTabs = ({
  pageName,
  officeMenu,
  balanceTabs = officeMenu,
  isPasswordDefined
}) => {
  const tabs = pageName === 'balance' ? balanceTabs : officeMenu;

  return tabs?.filter((tab) => {
    if (!isPasswordDefined && tab?.title === CHANGE_PASSWORD_TAB_TILE) {
      return false;
    }

    return true;
  });
};

const PageSubmenu = ({ id, classNames = {}, isReplaceLink = false }) => {
  const { pathname } = useLocation();
  const counters = useUserStore('counters');
  const { isBonusHunter } = useAccountStatuses();
  const { config } = useConfig(id);
  const { officeMenu = [], pageName } = config;
  const { t } = useI18n();
  const { isShowSelfExcludedBlock = false, payments = {} } = useOtherSettings();

  const { isPasswordDefined } = useLoadIsPasswordDefined();

  const { documentStatusFormatStatus } = useStatuses({
    isOtherSensitive: true,
    isRepeatedSensitive: true
  });

  const { balanceTabs } = payments;

  const omitVerificationTab = makeOmitVerificationTab({
    isVerified: documentStatusFormatStatus === DOCUMENT_STATUSES.VERIFIED
  });

  const tabs = getTabs({
    pageName,
    officeMenu,
    balanceTabs,
    isPasswordDefined
  }).filter((tab) => !omitVerificationTab(tab));

  const [selfExclusion] = useLimits(LIMIT_TYPES.SELF_EXCLUSION);
  const isSelfExcludedUser = isShowSelfExcludedBlock && !isEmpty(selfExclusion);
  const {
    customActiveClassName = '',
    tabsWrapper = '',
    tabClassName = '',
    tabLinkClassName = '',
    tabTextClassName = ''
  } = classNames;

  if (tabs?.length === 1) {
    return null;
  }

  return ['bonus', 'club'].some((item) => pathname.includes(item)) &&
    (isBonusHunter || isSelfExcludedUser) ? null : (
    <>
      <Tabs
        classNames={{
          tabsClassName: clsx([styles.tabs, tabsWrapper]),
          tabClassName,
          tabActiveClassName: customActiveClassName,
          tabLinkClassName,
          tabTextClassName
        }}
        list={tabs.map(
          ({ title, link: itemLink, label, counterName, ...rest }) => ({
            label: t(
              title.startsWith('web.') ? title : label || `header.${title}`
            ),
            link: `${itemLink}`,
            title,
            counter: counters[counterName],
            ...rest
          })
        )}
        pathname={pathname}
        LocalizedNavLink={LocalizedNavLink}
        isReplaceLink={isReplaceLink}
      />
    </>
  );
};

export default PageSubmenu;
