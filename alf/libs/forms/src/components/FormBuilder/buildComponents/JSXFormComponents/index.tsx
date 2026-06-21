import { Children, ComponentType, ReactElement, ReactNode } from 'react';
import { invert } from 'lodash-es';
import { FormValidationMap } from '@alf/validators';
import {
  childValidPredicate,
  makeChildWithPropsExtend,
  withRules as makeWithRules
} from './utils';

interface JSXFormComponentsProps {
  children: ReactNode;
  formComponentsMap?: Record<string, ComponentType<unknown>>;
  formValidationMap?: FormValidationMap;
  formProps?: Record<string, unknown>;
}

const JSXFormComponents = ({
  children,
  formComponentsMap = {},
  formValidationMap = {},
  formProps = {}
}: JSXFormComponentsProps): ReactNode => {
  const invertedFormComponents = invert(formComponentsMap);
  const withRules = makeWithRules({ formValidationMap });
  const getExtraProps = (node: ReactElement) => ({
    ...withRules(node as unknown as Parameters<typeof withRules>[0]),
    formProps
  });
  const extendChildWithProps = makeChildWithPropsExtend(
    childValidPredicate({ invertedFormComponents }) as unknown as (
      element: ReactElement
    ) => boolean,
    getExtraProps
  );

  return Children.map(children, extendChildWithProps);
};

export default JSXFormComponents;
