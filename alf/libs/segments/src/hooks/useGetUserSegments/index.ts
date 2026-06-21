import { useContext, useMemo } from 'react';
import { matchPath } from 'react-router';
import { DateTime } from 'luxon';
import { path } from 'ramda';
import { SiteSettingsContext } from '@namespace/cms/src/store/siteSettings/context';
import { useOtherSettings } from '@namespace/cms/src/storeSettings';
import {
  getLocalStorageValue,
  getSessionStorageValue,
  LOCAL_STORAGE_KEYS,
  SEGMENT_FIELDS,
  SESSION_STORAGE_KEYS,
  setLocalStorageValue
} from '@namespace/helpers';
import { useI18n, useLocation } from '@namespace/i18n';
import { USER_ROLES } from '@namespace/user/src/constants';
import { useGetCountryId } from '@namespace/user/src/hooks/useGetCountryId';
import {
  useIsLoggedIn,
  useMainDocument,
  useUserSettings,
  useUserStore
} from '@namespace/user/src/store';
import { ALL_VALUE, LOGGED_OUT, REGISTRATION_TYPES } from '../../constants';
import getNewUserSegments from '../../utils/getNewUserSegments';
import type { ISiteSettings } from '../types';

const {
  USER_SEGMENTS_FILTER,
  USER_SEGMENTS_ALL,
  USER_SEGMENTS,
  HAS_BEEN_LOGGED_IN
} = LOCAL_STORAGE_KEYS;

const useGetUserSegments = () => {
  const { language, f } = useI18n();
  const isLoggedIn = useIsLoggedIn();
  const {
    role,
    isDefaultRegisteredUser,
    vipStatus,
    dateOfBirth,
    countOfSuccessfulDeposits
  } = useUserStore([
    'role',
    'isDefaultRegisteredUser',
    'vipStatus',
    'dateOfBirth',
    'countOfSuccessfulDeposits'
  ]);
  const deposit = useUserStore(path(['activeWallet', 'deposit']));
  const { verified = false, status = '' } = useMainDocument();
  // todo: Add default config userSettings to zod
  const {
    bTag: {
      affiliateId = '',
      creativeId = '',
      trackerId = '',
      zoneId = ''
    } = {}
  } = useUserSettings(['bTag']);

  const { pathname } = useLocation();
  const [settings]: [ISiteSettings] = useContext(SiteSettingsContext);
  const { userSegments: segments } = settings || {};

  const prevPathname = useMemo(
    () => getSessionStorageValue(SESSION_STORAGE_KEYS.PREV_PATHNAME, ''),
    [pathname]
  );
  const { groups } = useOtherSettings();

  // start of segments user filter settings
  const verify = Boolean(verified && status === 'VERIFIED');
  const countryId = useGetCountryId();
  const age = useMemo(
    () =>
      isLoggedIn
        ? Math.floor(
            DateTime.local().diff(
              f.getDateTime({
                date: dateOfBirth
              }),
              'years'
            ).years
          )
        : ALL_VALUE,
    [isLoggedIn, dateOfBirth, f]
  );

  const segmentationUserRole = useMemo(() => {
    let userRole = role;
    if (role === USER_ROLES.GUEST) {
      const hasBeenLoggedIn = getLocalStorageValue(HAS_BEEN_LOGGED_IN);
      if (hasBeenLoggedIn) {
        userRole = LOGGED_OUT;
      }
    }
    return userRole;
  }, [role]);

  const registration = isDefaultRegisteredUser
    ? REGISTRATION_TYPES.SHORT
    : REGISTRATION_TYPES.FULL;

  const balance = isLoggedIn ? Number(deposit) : ALL_VALUE;

  const typeOfDeposits = useMemo(() => {
    const countOfDeposits = Number(countOfSuccessfulDeposits);
    if (countOfDeposits === 0) {
      return 'noDeposits';
    }
    if (countOfDeposits === 1) {
      return 'firstDeposit';
    }
    return 'moreThanOneDeposit';
  }, [countOfSuccessfulDeposits]);

  const group = useMemo(
    () =>
      Object.keys(groups).find((key) =>
        groups[key].some((groupPath: string) =>
          matchPath({ path: groupPath, end: false }, prevPathname)
        )
      ),
    [prevPathname]
  );

  const response = useMemo(() => {
    if (!segments) {
      return {
        allSegments: [],
        userSegments: [],
        allSegmentsNames: [],
        userSegmentsNames: []
      };
    }
    const userFilter = {
      [SEGMENT_FIELDS.USER_GROUP]: segmentationUserRole,
      [SEGMENT_FIELDS.AGE_FROM]: age,
      [SEGMENT_FIELDS.AGE_TO]: age,
      [SEGMENT_FIELDS.ACCOUNT_VERIFIED]: isLoggedIn ? verify : ALL_VALUE,
      [SEGMENT_FIELDS.REGISTRATION]: isLoggedIn ? registration : ALL_VALUE,
      [SEGMENT_FIELDS.BALANCE_FROM]: balance, // 2 same values for consistency, all filter values named like segment values
      [SEGMENT_FIELDS.BALANCE_TO]: balance,
      [SEGMENT_FIELDS.VIP]: isLoggedIn ? vipStatus : ALL_VALUE,
      [SEGMENT_FIELDS.AFFILIATE_ID]: affiliateId,
      [SEGMENT_FIELDS.CREATIVE_ID]: creativeId,
      [SEGMENT_FIELDS.SITE_TRACKER_ID]: trackerId,
      [SEGMENT_FIELDS.ANID_ZONE_ID]: zoneId,
      [SEGMENT_FIELDS.LANGUAGES]: language,
      [SEGMENT_FIELDS.COUNTRIES]: countryId,
      [SEGMENT_FIELDS.USER_DEPOSITED]: isLoggedIn ? typeOfDeposits : ALL_VALUE,
      [SEGMENT_FIELDS.GROUP]: group
    };

    const { newUserSegments, allSegmentsNames, userSegmentsNames } =
      getNewUserSegments(segments, userFilter);

    // needed for qa debug, and for storageCountryId feature
    setLocalStorageValue(USER_SEGMENTS_FILTER, userFilter);
    setLocalStorageValue(USER_SEGMENTS_ALL, segments);
    setLocalStorageValue(USER_SEGMENTS, newUserSegments);

    return {
      allSegments: segments,
      userSegments: newUserSegments,
      allSegmentsNames,
      userSegmentsNames
    };
  }, [
    isLoggedIn,
    age,
    verify,
    isDefaultRegisteredUser,
    deposit,
    affiliateId,
    creativeId,
    trackerId,
    zoneId,
    language,
    countryId,
    countOfSuccessfulDeposits,
    segments?.length,
    vipStatus,
    registration,
    balance,
    segmentationUserRole,
    typeOfDeposits,
    group
  ]);

  return response;
};

export default useGetUserSegments;
