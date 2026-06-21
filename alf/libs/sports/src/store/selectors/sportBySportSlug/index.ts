import { find, pathOr, propEq } from 'ramda';
import { createSbSelector, useSportsbookSelector } from '../../store';
import type { ServiceId, Sport } from '../../types';

export const selectSportBySportSlug = (
  sportSlug: string,
  serviceId: ServiceId
) =>
  createSbSelector(
    [pathOr<Sport[]>([], ['sports', serviceId])],
    find<Sport>(propEq(sportSlug, 'sportSlug'))
  );

export const useSportBySportSlug = (
  sportSlug: Sport['sportSlug'],
  serviceId: ServiceId
): Sport | undefined =>
  useSportsbookSelector(selectSportBySportSlug, [sportSlug, serviceId]);
