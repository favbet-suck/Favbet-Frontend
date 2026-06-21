import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { PreparedRule } from '../../../../utils/password';
import { IconWrapper } from './components/IconWrapper';
import { getRuleDisplayState } from './utils/getRuleDisplayState';

import styles from './index.module.css';

type RulesListProps = {
  withErrorType?: boolean;
  value: string | null;
  ruleList?: PreparedRule[];
  classNames?: {
    wrapper?: string;
    rulesListItem?: string;
  };
};

const RulesList = ({
  value,
  ruleList = [],
  withErrorType = false,
  classNames = {
    wrapper: '',
    rulesListItem: ''
  }
}: RulesListProps) => (
  <Box
    className={clsx([styles.labelWrapper, classNames.wrapper])}
    direction="column"
  >
    {ruleList.map((rule, index) => {
      const { ruleState, shouldDisplay } = getRuleDisplayState({
        rule,
        value,
        withError: withErrorType
      });

      if (!shouldDisplay) {
        return null;
      }

      return (
        <Box
          className={clsx(classNames.rulesListItem, styles.rulesListItem)}
          key={rule.label}
          align="center"
          left="s"
          data-role={`reg-rules-list-${index}`}
        >
          <IconWrapper type={ruleState} index={index} />
          <AText color="input_help_txt" breed="R" size="s">
            {rule.label}
          </AText>
        </Box>
      );
    })}
  </Box>
);

export default RulesList;
