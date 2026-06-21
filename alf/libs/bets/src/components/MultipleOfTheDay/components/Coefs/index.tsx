import { useCallback } from 'react';
import { AText, Box } from '@alf/uikit';
import { useOutcomeCalculation } from '@namespace/common';
import { BetId } from '../../../../store';

import styles from './index.module.css';

type CoefBtnProps = {
  value?: number | string;
  isActive: boolean;
  id: BetId;
  onClick: (id: BetId) => void;
};

type CoefsProps = {
  ids: BetId[];
  coefs: Record<BetId, number | string>;
  currentId: BetId;
  onClick: (id: BetId) => void;
};

const CoefBtn = ({ value, isActive, id, onClick }: CoefBtnProps) => {
  const handleClick = useCallback(() => {
    onClick(id);
  }, [id, onClick]);

  return (
    <Box
      onClick={handleClick}
      className={`${styles.coefBtn} ${isActive ? styles.active : ''}`}
      bottom="xs"
    >
      <AText
        color={isActive ? 'betslip_txt_color_3' : 'betslip_txt_color_1'}
        padding="0 s"
        breed="R"
        size="s"
      >
        {value}
      </AText>
    </Box>
  );
};

export const Coefs = ({ ids, coefs, currentId, onClick }: CoefsProps) => {
  const outcomeCalculation = useOutcomeCalculation();
  return (
    <Box className={styles.container} direction="column">
      <Box data-role="expressDay-coefs" className={styles.coefBtns}>
        {ids.map((id) => (
          <CoefBtn
            key={id}
            id={id}
            isActive={id === currentId}
            value={outcomeCalculation(coefs[id])}
            onClick={onClick}
          />
        ))}
      </Box>
      <Box
        data-role="expressDay-id"
        className={styles.currentId}
        bottom="s"
        top="xs"
      >
        <AText color="betslip_txt_color_4" breed="B" size="s">
          {`# ${currentId}`}
        </AText>
      </Box>
    </Box>
  );
};
