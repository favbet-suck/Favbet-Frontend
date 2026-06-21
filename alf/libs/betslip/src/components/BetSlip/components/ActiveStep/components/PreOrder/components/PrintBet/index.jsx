import { useMemo } from 'react';
import Barcode from 'react-barcode';
import {
  BARCODE_FONT,
  BARCODE_FORMAT,
  BET_TYPES
} from '@namespace/bets/src/constants';
import { useI18n } from '@namespace/i18n';
import {
  useBasketFields,
  useBetslipStore
} from '../../../../../../../../store';
import formatBarCode from '../../../../../../../../utils/formatBarCode';
import EventRow from './components/EventRow';

import styles from './index.module.css';

const PrintBet = () => {
  const { choosenBets = [], isPreOrderDone } = useBetslipStore([
    'choosenBets',
    'isPreOrderDone'
  ]);
  const {
    coef,
    type,
    ticket_id: ticketId,
    count_variants: countVariants,
    count_items: countItems,
    time_stamp: timeStamp,
    selected_variants: selectedVariants,
    variants
  } = useBasketFields([
    'coef',
    'type',
    'ticket_id',
    'count_variants',
    'count_items',
    'time_stamp',
    'selected_variants',
    'variants'
  ]);
  const { t, f } = useI18n();
  const DATE_FORMATS_TYPES = f.getFormats();

  const timestampFormatted = f.getDateTime({ date: timeStamp });

  const fixedCount = useMemo(
    () =>
      choosenBets.reduce(
        (acc, outcome) => (outcome.fixed && outcome.choose ? acc + 1 : acc),
        0
      ),
    [choosenBets]
  );

  const complexSystemTitles = useMemo(
    () =>
      selectedVariants.reduce(
        (acc, variant, index) =>
          `${acc}${fixedCount ? `${fixedCount}F + ` : ''}${variant}/${
            variants.length
          }${index !== selectedVariants.length - 1 ? ',' : ''} `,
        ''
      ),
    [selectedVariants, variants, fixedCount]
  );

  if (!isPreOrderDone) {
    return null;
  }

  return (
    <div className={styles.container}>
      <img src="/images/betslip/betslip-print-logo.svg" alt="" />
      <div className={styles.title}>
        {timestampFormatted?.toFormat(
          `${DATE_FORMATS_TYPES.MY_BETS_DATE} ${DATE_FORMATS_TYPES.MY_BETS_TIME}`
        )}
        {` ${t('bets.betsDetails.table.preorder')}`}
      </div>
      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.headerCell}>
              {t('bets.betsDetails.table.event')}
            </th>
            <th className={styles.headerCell}>
              {t('bets.betsDetails.table.dateOdds')}
            </th>
          </tr>
        </thead>
        <tbody>
          {choosenBets.map((bet) => (
            <EventRow
              isPreOrderDone={isPreOrderDone}
              key={bet.event_line_position}
              betDetails={bet}
              eventLinePosition={bet.event_line_position}
              eventName={bet.event_name}
            />
          ))}
          {type === BET_TYPES.MULTIPLE && (
            <>
              <tr className={styles.spacer} />
              <tr className={styles.totalOdds}>
                <td className={styles.dataCell}>
                  {t('bets.betsSport.bidType.multiple')}
                </td>
                <td className={styles.dataCell}>{coef.toFixed(2)}</td>
              </tr>
            </>
          )}
          {type === BET_TYPES.SYSTEM && (
            <>
              <tr className={styles.spacer} />
              <tr className={styles.totalOdds}>
                <td className={styles.dataCell} colSpan={2}>
                  {`${t(
                    'bets.betsSport.bidType.system'
                  )} ${countVariants}/${countItems}`}
                </td>
              </tr>
            </>
          )}
          {type === BET_TYPES.MULTI_SYSTEM && (
            <>
              <tr className={styles.spacer} />
              <tr className={styles.totalOdds}>
                <td className={styles.dataCell} colSpan={2}>
                  {`${t(
                    'bets.betsSport.bidType.system'
                  )} ${complexSystemTitles}`}
                </td>
              </tr>
            </>
          )}
        </tbody>
      </table>
      <div className={styles.barcode}>
        <Barcode
          value={formatBarCode(ticketId)}
          format={BARCODE_FORMAT}
          background="transparent"
          height={60}
          fontSize={26}
          margin={0}
          marginRight={30}
          marginLeft={30}
          font={BARCODE_FONT}
          text={formatBarCode(ticketId)}
          textMargin={13}
        />
      </div>
    </div>
  );
};

export default PrintBet;
