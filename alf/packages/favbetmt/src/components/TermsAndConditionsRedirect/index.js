import { useEffect } from 'react';
import { useGeneralRoutes } from '@namespace/cms';
import { getLocalStorageValue } from '@namespace/helpers';
import { useLocation } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import { LOCAL_STORAGE_KEYS } from '../../constants';

const TermsAndConditionsRedirect = () => {
  const { push } = useHistory();
  const { pathname } = useLocation();
  const currentRulesState = getLocalStorageValue(
    LOCAL_STORAGE_KEYS.TERMS_AND_CONDITIONS
  );
  const { termsAndConditions, cookieDeclaration } = useGeneralRoutes();

  useEffect(() => {
    if (
      !currentRulesState &&
      pathname !== termsAndConditions &&
      pathname !== cookieDeclaration &&
      pathname !== `${cookieDeclaration}/`
    ) {
      setTimeout(() => push(termsAndConditions), 300);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentRulesState, pathname]);

  return null;
};

export default TermsAndConditionsRedirect;
