import { getThemesComponent } from '@namespace/themes';
import { ServiceProperties as DefaultServiceProperties } from './index';

export const ServiceProperties = getThemesComponent(
  DefaultServiceProperties,
  'ServiceProperties'
);
