import { AText, Box } from '@alf/uikit';
import { hasRuleError } from '@alf/validators';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

export const PasswordRulesList = ({ value, ruleList }) => (
  <Box className={styles.wrapper}>
    <Box className={styles.content} direction="column">
      {ruleList.map((rule, index) => {
        const isRuleError = hasRuleError(value, rule.rules);

        return (
          <Box
            className={styles.rulesListItem}
            key={rule.label}
            align="center"
            left="s"
            data-role={`reg-rules-list-${index}`}
          >
            <Box
              padding="0 xs"
              right="xs"
              data-role={`reg-rules-icon-${index}`}
            >
              <Icon
                data-role={`rules-list-${isRuleError ? 'invalid' : 'valid'}`}
                name={
                  isRuleError
                    ? 'icons/general/validation/error'
                    : 'icons/general/validation/success'
                }
                size="2xs"
                color={isRuleError ? 'txt_color_1' : 'state_success'}
              />
            </Box>
            <AText
              color={isRuleError ? 'txt_color_1' : 'state_success'}
              breed="R"
              size="s"
            >
              {rule.label}
            </AText>
          </Box>
        );
      })}
    </Box>
  </Box>
);
