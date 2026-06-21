import { ReactNode } from 'react';

export type MockedComponentProps = Record<string, unknown> & {
  children?: ReactNode;
};
