import { intersection } from 'lodash-es';
import { WRAPPER_TYPES_MAP } from '../../constants';
import { getPageComponentTypes } from '../getPageComponentTypes';

export const getPageConfigWrapperTypes = (config) => {
  const pageComponentTypes = getPageComponentTypes(config);

  return Object.entries(WRAPPER_TYPES_MAP).reduce(
    (memo, [context, componentTypes]) =>
      intersection(pageComponentTypes, componentTypes).length
        ? [...memo, context]
        : memo,
    []
  );
};
