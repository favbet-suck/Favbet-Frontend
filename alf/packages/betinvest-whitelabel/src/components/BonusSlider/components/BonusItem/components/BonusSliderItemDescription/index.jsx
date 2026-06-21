import { keyBy } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { BONUS_DETAILS_KEYS } from '@namespace/bonuses';
import { useI18n } from '@namespace/i18n';
import { BonusSliderItemDescriptionWrapper } from '../../../../common/BonusSliderItemDescriptionWrapper';

import styles from './index.module.css';

const { MIN_DEPOSIT, WAGER_AMOUNT, MAX_BONUS, BONUS_AMOUNT } =
  BONUS_DETAILS_KEYS;
export const BonusSliderItemDescription = ({
  bonus = {},
  sliderIndex,
  isActive
}) => {
  const { t } = useI18n();

  const { bonusName, bonusDetailsList = [] } = bonus;

  const bonusDetailsListByKey = keyBy(bonusDetailsList, 'key');

  const minDepositDetails = bonusDetailsListByKey[MIN_DEPOSIT];

  return (
    <BonusSliderItemDescriptionWrapper
      bonus={bonus}
      sliderIndex={sliderIndex}
      isActive={isActive}
      bonusTitle={t(bonusName)}
      currency={bonus.currency}
    >
      <Box justify="between" className={styles.descriptionWrapper}>
        {minDepositDetails && (
          <Box direction="column" className={styles.leftDescriptionWrapper}>
            <AText color="txt_color_1" breed="R" size="xs">
              {minDepositDetails.name}
            </AText>
            <Box className={styles.amountWrapperComponent} gap="xs">
              <AText
                className={styles.amount}
                color="txt_color_1"
                size="m"
                breed="B"
              >
                {minDepositDetails?.amount}
              </AText>
              <AText
                className={styles.amount}
                color="txt_color_1"
                size="m"
                breed="B"
              >
                {minDepositDetails?.currency}
              </AText>
            </Box>
          </Box>
        )}
        <Box className={styles.rightDescriptionWrapper}>
          <Box
            direction="column"
            gap="xxs"
            className={styles.rightDescriptionContent}
            justify="end"
          >
            {[WAGER_AMOUNT, MAX_BONUS, BONUS_AMOUNT].map((bonusDetailsKey) => {
              if (bonusDetailsListByKey[bonusDetailsKey]) {
                const { name, amount, currency, value } =
                  bonusDetailsListByKey[bonusDetailsKey];

                return (
                  <Box gap="xs" key={name} justify="end">
                    <AText
                      color="txt_color_2"
                      breed="R"
                      size="xs"
                      className={styles.title}
                    >
                      {name}
                    </AText>
                    <Box className={styles.amountWrapperComponent} gap="xxs">
                      {amount && currency ? (
                        <>
                          <AText color="txt_color_2" breed="B" size="xs">
                            {amount}
                          </AText>
                          {currency && (
                            <AText color="txt_color_2" breed="B" size="xs">
                              {currency}
                            </AText>
                          )}
                        </>
                      ) : (
                        <AText color="txt_color_2" breed="B" size="xs">
                          {value}
                        </AText>
                      )}
                    </Box>
                  </Box>
                );
              }
              return null;
            })}
          </Box>
        </Box>
      </Box>
    </BonusSliderItemDescriptionWrapper>
  );
};
