import { useCallback, useEffect, useMemo, useState } from 'react';
import { useOtherSettings } from '@namespace/cms';

const useEmailDomainSuggestions = ({ emailValue, setEmailValue }) => {
  const { emailSuggestedDomains } = useOtherSettings();
  const [isSuggestOpen, setIsSuggestOpen] = useState(false);

  const { localPart, domainPart } = useMemo(() => {
    const value = String(emailValue || '');
    const atIndex = value.indexOf('@');
    if (atIndex === -1) {
      return { localPart: '', domainPart: '' };
    }
    return {
      localPart: value.slice(0, atIndex),
      domainPart: value.slice(atIndex + 1)
    };
  }, [emailValue]);

  const isEmailSuggestionAvailable = Boolean(emailSuggestedDomains?.length);

  const suggestionOptions = useMemo(() => {
    if (!localPart || !isEmailSuggestionAvailable) {
      return [];
    }
    const filtered = emailSuggestedDomains?.filter((emailDomain) =>
      emailDomain.toLowerCase().includes(domainPart.toLowerCase())
    );
    return filtered.map((emailDomain) => `${localPart}@${emailDomain}`);
  }, [
    localPart,
    domainPart,
    emailSuggestedDomains,
    isEmailSuggestionAvailable
  ]);

  useEffect(() => {
    if (isEmailSuggestionAvailable) {
      const value = String(emailValue || '');
      const shouldOpen =
        suggestionOptions.length > 0 &&
        value.includes('@') &&
        localPart.length > 0 &&
        !suggestionOptions.some((domainOpt) => value.includes(domainOpt));
      setIsSuggestOpen(shouldOpen);
    }
  }, [localPart, suggestionOptions, isEmailSuggestionAvailable, emailValue]);

  const handleSelectSuggestion = useCallback(
    (fullEmail) => {
      setEmailValue(fullEmail);
      setIsSuggestOpen(false);
    },
    [setIsSuggestOpen, setEmailValue]
  );

  return {
    isSuggestOpen,
    suggestionOptions,
    handleSelectSuggestion,
    closeSuggestions: () => setIsSuggestOpen(false),
    isEmailSuggestionAvailable
  };
};

export default useEmailDomainSuggestions;
