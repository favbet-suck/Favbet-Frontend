import { useEffect } from 'react';
import { useOtherSettings } from '@namespace/cms';
import { useSetBodyClass } from '@namespace/helpers';

export const useSetBodyTag = (sex: string) => {
  const { hasGenderBodyClass = false } = useOtherSettings();
  const { setBodyClass } = useSetBodyClass();

  useEffect(() => {
    if (hasGenderBodyClass) {
      setBodyClass(sex);
    }
  }, []);
};
