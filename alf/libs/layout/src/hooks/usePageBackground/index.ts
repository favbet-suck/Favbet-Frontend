import { useContext, useEffect, useRef } from 'react';
import { PageContext } from '@namespace/cms';
import { useColorScheme } from '@namespace/themes';

type PageContextValue = {
  page: {
    pageConfig?: {
      backgroundColor?: string;
      backgroundImage?: string;
    };
  };
};

export const usePageBackground = (): void => {
  const { page } = useContext(PageContext as React.Context<PageContextValue>);
  const { pageConfig = {} } = page;
  const { backgroundColor, backgroundImage } = pageConfig;
  const { isDarkModeEnabled } = useColorScheme();

  // todo: change it
  const bodyRef = useRef(document.body);

  useEffect(() => {
    if (bodyRef.current && (backgroundColor || backgroundImage)) {
      bodyRef.current.style.cssText = `
        ${backgroundImage ? `background-image: url(${backgroundImage});` : ''}
        ${backgroundColor ? `background-color: ${backgroundColor};` : ''}
      `;
    } else if (bodyRef.current) {
      document.body.style.removeProperty('background');
    }
  }, [backgroundColor, backgroundImage, bodyRef, isDarkModeEnabled]);
};
