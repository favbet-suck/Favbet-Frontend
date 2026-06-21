import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { Amount } from '@namespace/common';
import { BonusDetailItem } from '../../types';

import styles from './index.module.css';

export const BonusProgressDetails = ({
  detailsList = [],
  className = '',
  status = ''
}: {
  detailsList: BonusDetailItem[];
  className?: string;
  status?: string;
}) => (
  <ul
    data-testid="bonus-progress-details"
    className={`${className} ${styles.detailsDescription}`}
    data-role="bonus-progress-details"
  >
    {detailsList.map(
      ({ name, value, isBonusAmount, isAlwaysWithoutOpacity = false }) => (
        <li
          key={`${name} ${value}`}
          className={clsx([
            styles.detailsDescriptionItem,
            styles[`card_${status}` as keyof typeof styles] || '',
            isAlwaysWithoutOpacity && styles.noOpacity
          ])}
          data-role="bonus-progress-details-list-item-wrapper"
        >
          <Box
            align="baseline"
            data-role="bonus-progress-details-list-item-container"
          >
            <AText className={styles.detailsDescriptionItemWrap}>
              <AText
                breed="R"
                size="s"
                color="po_txt_color_3"
                className={styles.detailsDescriptionItemName}
                data-role="bonus-progress-details-list-item-name"
              >
                {name}{' '}
              </AText>
              {isBonusAmount ? (
                <Amount
                  amount={value}
                  convertedAmountBreed="B"
                  currentAmountBreed="B"
                  currentCurrencyBreed="B"
                  convertedCurrencyBreed="B"
                  convertedAmountColor="po_txt_color_1"
                  currentAmountColor="po_txt_color_1"
                  data-role="bonus"
                />
              ) : (
                <AText
                  breed="B"
                  size="s"
                  color="po_txt_color_1"
                  data-role="bonus-progress-details-list-item-value"
                >
                  {value}
                </AText>
              )}
            </AText>
          </Box>
        </li>
      )
    )}
  </ul>
);
