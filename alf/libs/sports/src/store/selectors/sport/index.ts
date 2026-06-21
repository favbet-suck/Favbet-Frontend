import { find, pathOr, propEq } from 'ramda';
import { createSbSelector, useSportsbookSelector } from '../../store';
import type { ServiceId, Sport, SportId } from '../../types';

export const selectSportById = (sportId: SportId, serviceId: ServiceId) =>
  createSbSelector(
    [pathOr<Sport[]>([], ['sports', serviceId])],
    find<Sport>(propEq(sportId, 'sportId'))
  );

export const useSport = (
  sportId: SportId,
  serviceId: ServiceId
): Sport | undefined =>
  useSportsbookSelector(selectSportById, [sportId, serviceId]);
