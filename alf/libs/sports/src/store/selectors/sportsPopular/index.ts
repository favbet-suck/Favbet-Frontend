import { filter, pathOr } from 'ramda';
import { shallow } from 'zustand/shallow';
import { MODE } from '../../../constants';
import { createSbSelector, useSportsbookSelector } from '../../store';
import type { ServiceId, Sport } from '../../types';

export const selectPopularSports = (serviceId: ServiceId = MODE.PRE_MATCH) =>
  createSbSelector(
    [pathOr<Sport[]>([], ['sports', serviceId])],
    filter(({ eventCount }) => eventCount > 0) as (x: Sport[]) => Sport[]
  );

export const usePopularSports = (serviceId: ServiceId) =>
  useSportsbookSelector(selectPopularSports, [serviceId], shallow);
