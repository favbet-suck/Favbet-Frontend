import { AText, Box } from '@alf/uikit';
import { hasRuleError } from '@alf/validators';
import { Icon } from '@namespace/icons2';

const RULES_MAP = {
  error: {
    icon: 'notverified',
    color: 'txt_color_1'
  },
  success: {
    icon: 'verified',
    color: 'state_success'
  }
};

export const PasswordRulesList = ({ value, ruleList }) => {
  return (
    <Box top="s" left="xs" direction="column">
      {ruleList.map((rule, index) => {
        const isRuleError = hasRuleError(value, rule.rules);

        const { icon, color } = RULES_MAP[isRuleError ? 'error' : 'success'];

        return (
          <Box
            gap="s"
            align="center"
            key={rule.label}
            margin="xs 0"
            data-role={`reg-rules-list-${index}`}
          >
            <Box data-role={`reg-rules-icon-${index}`}>
              <Icon
                size="2xs"
                color={color}
                data-role={`rules-list-${rule.type}`}
                name={`icons/general/state/${icon}`}
              />
            </Box>
            <AText size="s" breed="R" color={color}>
              {rule.label}
            </AText>
          </Box>
        );
      })}
    </Box>
  );
};
