import { SERVICE_IDS } from '../../../../constants';

type ServiceIdKey = keyof typeof SERVICE_IDS;

export const getServiceIds = (services: ServiceIdKey[] = []) =>
  services.reduce<number[]>(
    (acc, service) => [...acc, SERVICE_IDS[service]],
    []
  );
