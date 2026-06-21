import { useEffect } from 'react';
import { useSetBodyClass } from '@namespace/helpers';

export const useSetThemeClassToBody = (themeName: string) => {
  const { setBodyClass } = useSetBodyClass();

  useEffect(() => {
    setBodyClass(themeName);
  }, [themeName]);
};
