import type { PropsWithChildren } from 'react';
import {
  Children,
  cloneElement,
  isValidElement,
  ReactElement,
  ReactNode
} from 'react';

type AnyProps = PropsWithChildren<Record<string, unknown>>;

type Predicate = (element: ReactElement<AnyProps>) => boolean;
type GetProps = (element: ReactElement<AnyProps>) => Record<string, unknown>;

const makeChildWithPropsExtend =
  (predicate: Predicate, getProps: GetProps) =>
  (node: ReactNode): ReactNode => {
    if (!isValidElement<AnyProps>(node)) {
      return node;
    }

    const { children, ...props } = node.props || {};
    const shouldExtendWithProps = predicate(node);
    const hasChildren = Boolean(children);
    const extraProps = getProps(node);

    if (hasChildren) {
      const newProps = shouldExtendWithProps ? extraProps : {};
      const newChildren = Children.map(
        children,
        makeChildWithPropsExtend(predicate, getProps)
      );

      return cloneElement(node, newProps, newChildren);
    }

    const newProps = shouldExtendWithProps ? { ...extraProps, ...props } : {};

    return shouldExtendWithProps ? cloneElement(node, newProps) : node;
  };

export default makeChildWithPropsExtend;
