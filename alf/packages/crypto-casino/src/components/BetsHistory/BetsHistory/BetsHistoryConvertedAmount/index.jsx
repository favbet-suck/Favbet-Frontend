import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { BET_RESULT_STATUS } from '@namespace/bets';
import { useI18n } from '@namespace/i18n';
import { useFiatExchange } from '@namespace/user';
import { useBettingCurrency } from '@namespace/user/src/store';
import { calculateToCryptoByRate } from '../../../../utils/converters';

import styles from './index.module.css';

export const BetsHistoryConvertedAmount = ({
  isNeedIcon = true,
  isDetailPage = false,
  cryptoCurrency,
  cardSumIn,
  cryptoSum,
  cardSumWin,
  cryptoRate,
  cardResult
}) => {
  const { t } = useI18n();
  const { convertToFiat } = useFiatExchange();
  const bettingCurrency = useBettingCurrency();
  const cryptoSumWin = calculateToCryptoByRate(cardSumWin, cryptoRate);
  const cryptoOutSum = cryptoSum || cryptoSumWin;
  return (
    <Box
      className={clsx(
        styles.itemWrapper,
        isNeedIcon && styles.line,
        isDetailPage && styles.detailPage
      )}
      gap="s"
      align="center"
    >
      {isNeedIcon && (
        <img
          width="24px"
          height="24px"
          alt=""
          src={`/minio/currencies/wallets/${cryptoCurrency}.svg`}
        />
      )}
      <Box gap="xxs" direction="column">
        <AText color="po_txt_color_3" size="s" breed="R">
          {cardSumIn
            ? t('bets.betsSport.betsHistory.stake')
            : t(
                `bets.betsSport.betsHistory.${
                  cardResult === BET_RESULT_STATUS.UNDEFINED
                    ? 'possiblePayout'
                    : 'payout'
                }`
              )}
        </AText>
        <Box
          gap="xs"
          direction={isDetailPage && 'column'}
          className={clsx(!isDetailPage && styles.sum)}
        >
          <AText color="po_txt_color_1" size="m" breed="B">
            {`${convertToFiat(
              cryptoOutSum,
              cryptoCurrency
            )} ${bettingCurrency}`}
          </AText>
          <AText
            color="po_txt_color_1"
            size="xs"
            breed="R"
            style={{ opacity: 0.8 }}
          >
            {`${cryptoOutSum} ${cryptoCurrency}`}
          </AText>
        </Box>
      </Box>
    </Box>
  );
};
