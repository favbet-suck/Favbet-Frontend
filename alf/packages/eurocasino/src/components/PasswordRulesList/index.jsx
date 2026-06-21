import { AText, Box } from '@alf/uikit';
import { hasRuleError } from '@alf/validators';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

export const PasswordRulesList = ({ value, ruleList }) => (
  <Box className={styles.wrapper} direction="column" gap="s">
    {ruleList.map((rule, index) => {
      const isRuleError = hasRuleError(value, rule.rules);

      return (
        <Box
          key={rule.label}
          align="center"
          left="s"
          gap="s"
          data-role={`reg-rules-list-${index}`}
        >
          <Icon
            data-role={`rules-list-${isRuleError ? 'invalid' : 'valid'}`}
            name={
              isRuleError
                ? 'icons/general/action/close'
                : 'icons/general/action/success'
            }
            size="2xs"
            color={isRuleError ? 'txt_color_1' : 'state_success'}
          />
          <AText
            color={isRuleError ? 'input_help_txt' : 'state_success'}
            breed="R"
            size="s"
          >
            {rule.label}
          </AText>
        </Box>
      );
    })}
  </Box>
);
