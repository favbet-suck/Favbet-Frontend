import { FC } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { Amount } from '@namespace/common';
import { BonusDetailsItem } from '../../types';

import styles from './index.module.css';

type BonusProgressDetailsType = {
  detailsList: BonusDetailsItem[];
  className: string;
};

export const BonusProgressDetails: FC<BonusProgressDetailsType> = ({
  detailsList = [],
  className = ''
}) => (
  <ul
    className={`${className} ${styles.detailsDescription}`}
    data-testid="bonus-progress-list"
  >
    {detailsList.map(
      ({
        name,
        value,
        isBonusAmount,
        isAlwaysWithoutOpacity = false,
        isNotDisabled
      }) => (
        <li
          key={name}
          className={clsx([
            styles.detailsDescriptionItem,
            isAlwaysWithoutOpacity && styles.noOpacity,
            isNotDisabled && styles.notDisabled
          ])}
        >
          <Box align="center">
            <AText
              breed="R"
              size="s"
              color="po_txt_color_1"
              className={styles.detailsDescriptionItemName}
            >
              {name}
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
              />
            ) : (
              <AText breed="B" size="s" color="po_txt_color_1">
                {value}
              </AText>
            )}
          </Box>
        </li>
      )
    )}
  </ul>
);
