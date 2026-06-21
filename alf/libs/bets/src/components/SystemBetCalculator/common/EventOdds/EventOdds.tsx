import { AlertNotification, AText, Box, Button } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { EventOdd as EventOddType, EventOddsChange } from '../../types';
import { ErrorLabel } from '../ErrorLabel/ErrorLabel';
import { EventOdd } from '../EventOdd/EventOdd';

import styles from './index.module.css';

type EventOddsProps = {
  eventOdds?: EventOddType[];
  onChange: (change: EventOddsChange) => void;
  onCalculate: () => void;
  onDelete: () => void;
  isDisableCalcButton: boolean;
  isShowOddsError: boolean;
};

export const EventOdds = ({
  eventOdds = [],
  onChange,
  onCalculate,
  onDelete,
  isDisableCalcButton,
  isShowOddsError
}: EventOddsProps) => {
  const { t } = useI18n();

  return (
    <Box direction="column">
      <Box>
        <AText
          data-role="system-bet-calc-first-cell"
          breed="R"
          size="s"
          color="txt_color_7"
          className={`${styles.cell} ${styles.firstCell}`}
        >
          {t('system-bet-calculator.table.cell1')}
        </AText>
        <AText
          data-role="system-bet-calc-second-cell"
          className={`${styles.cell} ${styles.centralCell}`}
          breed="R"
          size="s"
          color="txt_color_7"
        >
          {t('system-bet-calculator.table.cell2')}
        </AText>
        <AText
          data-role="system-bet-calc-third-cell"
          breed="R"
          size="s"
          color="txt_color_7"
          className={styles.cell}
        >
          {t('system-bet-calculator.table.cell3')}
        </AText>
      </Box>
      {eventOdds.map(({ key, ...eventOdd }) => (
        <EventOdd key={key} {...eventOdd} onChange={onChange} />
      ))}
      {isShowOddsError && (
        <ErrorLabel labelText="odd.error" withBackground={true} />
      )}
      <AlertNotification
        data-role="system-bet-calc-second-step-alert"
        message={t('system-bet-calculator.alert.text2')}
        classNames={{ messageClassName: styles.alert }}
        isWithIcon={false}
      />
      <Box>
        <Button
          data-role="system-bet-calc-btn-calculate"
          className={styles.btn}
          intent="primary"
          actionType="color1"
          size="l"
          onClick={onCalculate}
          disabled={isDisableCalcButton}
        >
          {t('system-bet-calculator.btn.calculate')}
        </Button>
        <Button
          data-role="system-bet-calc-btn-delete"
          className={styles.btn}
          intent="secondary"
          actionType="color1"
          size="l"
          onClick={onDelete}
        >
          {t('system-bet-calculator.btn.clear')}
        </Button>
      </Box>
    </Box>
  );
};
