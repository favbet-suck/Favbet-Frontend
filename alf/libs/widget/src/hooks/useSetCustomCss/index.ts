import { useEffect } from 'react';
import { useWidgetStore } from '../../store';

export const useSetCustomCss = (): void => {
  const linkToCustomStyles = useWidgetStore('linkToCustomStyles');

  useEffect(() => {
    if (linkToCustomStyles) {
      const link = document.createElement('link');
      link.type = 'text/css';
      link.rel = 'stylesheet';
      link.href = linkToCustomStyles;
      document.head.appendChild(link);
    }
  }, [linkToCustomStyles]);
};
