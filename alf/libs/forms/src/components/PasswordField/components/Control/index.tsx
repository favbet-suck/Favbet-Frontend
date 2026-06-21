import clsx from 'clsx';
import { AText, Box, Label } from '@alf/uikit';
import { getInputVariant } from '@alf/uikit/helpers';
import { useThemeComponents } from '@namespace/themes';
import { PreparedRule } from '../../../../utils/password';
import RulesList from '../RulesList';

import styles from './index.module.css';

type ClassNames = {
  className?: string;
  hintClassName?: string;
  labelClassName?: string;
  wrapperClassName?: string;
  rulesListWrapper?: string;
  rulesListContent?: string;
  rulesListItem?: string;
};

type ControlProps = {
  'data-role'?: string;
  children?: React.ReactNode;
  error?: string | React.ReactElement;
  value?: string;
  ruleList?: PreparedRule[];
  hint?: string;
  label?: string | React.ReactNode;
  id?: string;
  isRulesListVisible?: boolean;
  showRuleError?: boolean;
  onClick?: () => void;
  classNames?: ClassNames;
  variant?: string;
};

const Control = ({
  'data-role': dataRole,
  children,
  error,
  value,
  ruleList,
  hint,
  label = '',
  id = '',
  isRulesListVisible = false,
  showRuleError = false,
  onClick = () => {},
  classNames: {
    className = '',
    hintClassName = '',
    labelClassName = '',
    wrapperClassName = '',
    rulesListWrapper = '',
    rulesListContent = '',
    rulesListItem = ''
  } = {},
  variant
}: ControlProps) => {
  const { PasswordRulesList = RulesList } = useThemeComponents();
  const { isCompact } = getInputVariant(variant);

  return (
    <Box
      className={clsx(styles.wrapper, wrapperClassName, {
        [styles.authWrapper]: isCompact
      })}
      onClick={onClick}
    >
      <Box
        data-role={dataRole && `${dataRole}-control`}
        direction="column"
        onClick={onClick}
        className={`${styles.controlContainer} ${className}`}
      >
        {label && !isCompact && (
          <Label
            data-role={dataRole && `${dataRole}-label`}
            htmlFor={id}
            className={`${styles.fieldLabel} ${labelClassName}`}
          >
            {label}
          </Label>
        )}
        {children}
        {error && (
          <AText
            data-role="control-error-message"
            size="s"
            color="input_error_txt"
            className={clsx({
              [styles.inputAuthHintError]: isCompact,
              [styles.inputHintError]: !isCompact
            })}
          >
            {error}
          </AText>
        )}
        {Boolean(ruleList?.length) && isRulesListVisible && (
          <PasswordRulesList
            value={value}
            ruleList={ruleList}
            withErrorType={showRuleError}
            classNames={{
              wrapper: rulesListWrapper,
              rulesListItem,
              content: rulesListContent
            }}
          />
        )}
        {!ruleList?.length && (
          <>
            {!error && hint && (
              <AText
                data-role="control-hint-message"
                size="xs"
                color="input_label_txt"
                className={`${styles.inputHint} ${hintClassName}`}
              >
                {hint}
              </AText>
            )}
          </>
        )}
      </Box>
    </Box>
  );
};

export default Control;
