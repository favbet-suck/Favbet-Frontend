import { useEffect } from 'react';
import { Identify } from '@amplitude/analytics-browser';
import { isEmpty } from 'lodash-es';
import { DateTime } from 'luxon';
import { AMPLITUDE_VIP_STATUSES } from '../constants';
import { AmplitudeVipStatusKeys, DateHelper, ParsedBTag, User } from './types';
import useGetAmplitude from './useGetAmplitude';

const useAmplitude = (
  user: User,
  isNotVerified: boolean,
  f: DateHelper,
  isMobile: boolean,
  parseBTagParam: (bTag?: string) => ParsedBTag
): void => {
  const { title, vipStatus = [], dateOfBirth, id: userId, bTag } = user;
  const parsedBTag = bTag ? parseBTagParam(bTag) : {};
  const { affiliateId, zoneId } = parsedBTag;
  const { amplitude, isUserPropertiesEnabled } = useGetAmplitude();

  useEffect(() => {
    if (amplitude && userId) {
      amplitude.setUserId(String(userId));

      if (isUserPropertiesEnabled && !isNotVerified) {
        const identifyEvent = new Identify();

        if (!isEmpty(vipStatus)) {
          const mappedVipStatuses = vipStatus.map(
            (status) =>
              AMPLITUDE_VIP_STATUSES[status as AmplitudeVipStatusKeys] || status
          );
          identifyEvent.set('vip_status', mappedVipStatuses);
        }

        if (dateOfBirth) {
          const age = Math.floor(
            DateTime.local().diff(
              f.getDateTime({
                date: dateOfBirth
              }),
              'years'
            ).years
          );
          identifyEvent.set('age', age);
        }

        if (title) {
          identifyEvent.set('gender', title);
        }

        if (zoneId) {
          identifyEvent.set('zone_id', zoneId);
        }

        if (affiliateId) {
          identifyEvent.set('affiliate_id', affiliateId);
        }

        identifyEvent.set(
          'platform_details',
          isMobile ? 'mobile_web' : 'desktop_web'
        );

        amplitude.identify(identifyEvent);
      }
    }
  }, [
    amplitude,
    isUserPropertiesEnabled,
    dateOfBirth,
    isNotVerified,
    title,
    userId,
    vipStatus,
    isMobile,
    zoneId,
    affiliateId
  ]);
};

export default useAmplitude;
