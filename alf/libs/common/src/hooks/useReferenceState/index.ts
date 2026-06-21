import { useEffect } from 'react';
import { memoize } from 'lodash-es';
import { useI18n } from '@namespace/i18n';
import { getReferences } from '../../api';
import { referenceActions } from '../../store/reference';

const memoGetReferences: (lang: string) => ReturnType<typeof getReferences> =
  memoize((lang: string) => getReferences(lang));

export const useReferenceState = (): void => {
  const { language } = useI18n();
  const { setReference } = referenceActions;

  useEffect(() => {
    run();
    async function run() {
      const referencesData = await memoGetReferences(language);
      setReference(referencesData);
    }
  }, [language]);
};
