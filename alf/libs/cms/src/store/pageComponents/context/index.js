import { createContext } from 'react';

export const PageComponentsContext = createContext();

export const PageComponentsProvider = ({ componentsMap, children }) => (
  <PageComponentsContext.Provider value={componentsMap}>
    {children}
  </PageComponentsContext.Provider>
);
