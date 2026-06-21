import { isValidElement } from 'react';

type ChildValidPredicateProps = {
  invertedFormComponents: {
    [key: string]: unknown;
  };
};

type ChildProps = {
  hasFormComponent?: unknown;
};

const childValidPredicate =
  ({ invertedFormComponents }: ChildValidPredicateProps) =>
  (i: React.ReactNode & { type?: string }) => {
    const isValid = isValidElement<ChildProps>(i);
    const isFormField =
      isValid &&
      Boolean(
        invertedFormComponents[String(i.type)] || i.props?.hasFormComponent
      );

    return isFormField;
  };

export default childValidPredicate;
