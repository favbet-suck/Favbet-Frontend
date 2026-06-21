import { Box, Popover } from '@alf/uikit';
import { EmailDomainSuggestions } from './components/EmailDomainSuggestions/EmailDomainSuggestions';
import useEmailDomainSuggestions from './hooks/useEmailDomainSuggestions';

import styles from './index.module.css';

export const EmailSuggestionsWrapper = ({
  children,
  emailValue,
  setEmailValue
}) => {
  const {
    isSuggestOpen,
    suggestionOptions,
    handleSelectSuggestion,
    closeSuggestions,
    isEmailSuggestionAvailable
  } = useEmailDomainSuggestions({ emailValue, setEmailValue });

  if (!isEmailSuggestionAvailable) {
    return children;
  }

  return (
    <Box direction="column" className={styles.wrapperClassName}>
      <Popover
        haveToCloseOutsideClick={true}
        isOpenExternal={isSuggestOpen}
        setIsOpenExternal={(open) => {
          if (!open && closeSuggestions) {
            closeSuggestions();
          }
        }}
        renderContentInPortal={true}
        trigger={children}
        content={
          <EmailDomainSuggestions
            options={suggestionOptions}
            onSelect={(val) => {
              handleSelectSuggestion(val);
              if (closeSuggestions) {
                closeSuggestions();
              }
            }}
            setIsOpen={(open) => {
              if (!open && closeSuggestions) {
                closeSuggestions();
              }
            }}
          />
        }
      />
    </Box>
  );
};
