import { AText, Box, DataTable } from '@alf/uikit';
import { useOutcomeCalculation } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { BetEventDetails } from '../EventDetails';
import { BetDetailsElement, BetDetailsTableProps } from '../types';

import styles from './index.module.css';

type IndexCellProps = { index: number };
type RowCellProps = { row: BetDetailsElement };

export const BetDetailsTable = ({
  elements = [],
  cardType
}: BetDetailsTableProps) => {
  const { t } = useI18n();
  const outcomeCalculation = useOutcomeCalculation();
  const tableData = elements.map((element, index) => ({
    id: element.eventName ?? index,
    ...element
  }));

  return (
    <DataTable
      data={tableData}
      className={styles.table}
      columns={[
        {
          Header: '№',
          accessor: 'eventName',
          cellClass: styles.number,
          DataComponent: ({ index }: IndexCellProps) => `${index + 1}.`
        },
        {
          Header: t('bets.betsDetails.table.event'),
          accessor: 'eventName',
          cellClass: styles.event,
          DataComponent: ({ row: { eventName, ...rest } }: RowCellProps) => (
            <>
              <AText breed="B" size="s" color="po_txt_color_1">
                {eventName}
              </AText>
              <BetEventDetails
                {...rest}
                className={styles.eventDetails}
                cardType={cardType}
              />
            </>
          )
        },
        {
          Header: t('bets.betsDetails.table.result'),
          cellClass: styles.result,
          accessor: 'resultTotal',
          DataComponent: ({ row: { resultTotal } }: RowCellProps) => (
            <AText breed="R" size="s" color="po_txt_color_1">
              {resultTotal || '\u2014'}
            </AText>
          )
        },
        {
          Header: t('bets.betsDetails.table.bet'),
          accessor: 'outcomeName',
          cellClass: styles.bet,
          DataComponent: ({
            row: { resultTypeName, marketName, outcomeName, sportName }
          }: RowCellProps) => (
            <Box direction="column">
              <AText breed="B" size="s" color="po_txt_color_1">
                {outcomeName}
              </AText>
              {sportName !== 'Bonus' && ( // it's no way way to check is it bonus
                <AText breed="R" size="s" color="po_txt_color_3">
                  {`${resultTypeName} - ${marketName}`}
                </AText>
              )}
            </Box>
          )
        },
        {
          Header: t('bets.betsDetails.table.coefficient'),
          accessor: 'outcomeCoef',
          cellClass: styles.coef,
          DataComponent: ({
            row: { outcomeCoef, carditemResultText, carditemResult }
          }: RowCellProps) => (
            <Box direction="column">
              <AText breed="B" size="s" color="po_txt_color_1">
                {outcomeCalculation(outcomeCoef)}
              </AText>
              <AText
                breed="R"
                size="s"
                className={styles[(carditemResult ?? '').toLowerCase()]}
              >
                {carditemResultText}
              </AText>
            </Box>
          )
        }
      ]}
    />
  );
};
