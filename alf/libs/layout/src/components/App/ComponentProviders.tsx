import { ComponentType, PropsWithChildren, ReactNode } from 'react';
import { appProvidersMap } from './providersMap';

type ComponentProvidersProps = {
  children: ReactNode;
  providersMap: Record<string, ComponentType<{ children: ReactNode }>>;
};

export const ComponentProviders = ({
  children,
  providersMap = {}
}: ComponentProvidersProps): ReactNode =>
  (
    Object.values({ ...appProvidersMap, ...providersMap }) as ComponentType<
      PropsWithChildren<unknown>
    >[]
  )
    .reverse() // apply providers top to bottom
    .reduce((memo, Provider) => <Provider>{memo}</Provider>, <>{children}</>);
