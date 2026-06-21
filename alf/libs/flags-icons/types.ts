// TODO: remove comment when prettier will be updated

import type { FlagIdToNameAndISOMap } from './flagsIdToNameAndISOMap';

export type FlagCountryId = keyof FlagIdToNameAndISOMap;

export type FlagCountryName = FlagIdToNameAndISOMap[FlagCountryId]['name'];

export type FlagCountryISO = Exclude<
  FlagIdToNameAndISOMap[FlagCountryId]['iso'],
  '' | ' '
>;
