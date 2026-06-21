import { AText, Box } from '@alf/uikit';
import { useOutcome } from '../../../../store/selectors/outcome';

import styles from './index.module.css';

const TwoField = ({ outcomeId, lineView }) => {
  const outcome = useOutcome(outcomeId);

  if (!outcome?.outcomeParam) {
    return null;
  }

  return (
    <Box
      align="center"
      justify="center"
      className={`${styles.param} ${lineView ? styles[lineView] : ''}`}
    >
      <AText size="s" breed="R">
        {outcome.outcomeParam}
      </AText>
    </Box>
  );
};

export default TwoField;
