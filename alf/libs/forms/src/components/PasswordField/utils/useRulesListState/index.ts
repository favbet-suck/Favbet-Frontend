import { useEffect, useMemo, useState } from 'react';
import { hasRuleError } from '@alf/validators';
import { useI18n } from '@namespace/i18n';
import { passwordRules, type ValidationRule } from '../../../../utils/password';

type UseRulesListProps = {
  showRulesOnChange: boolean;
  rules?: ValidationRule[];
  value: string;
  hideRulesOnBlur: boolean;
  withErrorRuleType: boolean;
};

const useRulesList = ({
  showRulesOnChange,
  rules,
  value,
  hideRulesOnBlur,
  withErrorRuleType
}: UseRulesListProps) => {
  const { t } = useI18n();
  const [isVisible, setIsVisible] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [showRuleError, setShowRuleError] = useState(false);

  const textRules = useMemo(() => passwordRules(t, rules), [t, rules]);

  useEffect(() => {
    if (!showRulesOnChange) {
      setIsVisible(true);
    }
  }, [showRulesOnChange]);

  useEffect(() => {
    const hasError = value
      ? textRules.some((i) =>
          hasRuleError(value, i.rules as RegExp | ((value: string) => boolean))
        )
      : false;

    if (isFocused) {
      const isPassed = Boolean(value && !hasError);

      setIsVisible(!isPassed);

      if (withErrorRuleType) {
        setShowRuleError(false);
      }
    } else if (!hasError || hideRulesOnBlur) {
      setIsVisible(false);
    } else {
      setShowRuleError(true);
    }
  }, [isFocused, textRules, value, hideRulesOnBlur, withErrorRuleType]);

  return {
    value: textRules,
    isVisible,
    showRuleError,
    focus() {
      setIsFocused(true);
    },
    unfocus() {
      setIsFocused(false);
    }
  };
};

export default useRulesList;
