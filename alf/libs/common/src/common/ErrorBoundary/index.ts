import { Component, type ReactNode } from 'react';
import { logNewRelicError, NEW_RELIC_LOG_ERRORS } from '@namespace/analytics';

type ErrorBoundaryProps = {
  children: ReactNode;
  displayOnError?: ReactNode;
  componentId?: string;
};

type ErrorBoundaryState = {
  isError: boolean;
};

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      isError: false
    };
  }

  componentDidCatch(e: Error) {
    const { componentId } = this.props;
    console.log('warn ERROR INSIDE', componentId);
    console.warn(e);
    this.setState({ isError: true });
    logNewRelicError(e, NEW_RELIC_LOG_ERRORS.RENDERING, { componentId });
  }

  render(): ReactNode {
    const { children, displayOnError = null } = this.props;
    const { isError } = this.state;
    if (isError) {
      return displayOnError;
    }

    return children;
  }
}
