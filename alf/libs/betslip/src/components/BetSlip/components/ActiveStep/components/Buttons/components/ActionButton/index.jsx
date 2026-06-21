import { AText, Box, Button } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { Amount } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import PreOrderButton from '../../../../../PreOrderButton';

import styles from './index.module.css';

export const ActionButton = ({
  text,
  currency,
  handleClick,
  possibleWin,
  isPreorderOnly,
  isSettingsOpen
}) => {
  const { t } = useI18n();
  const { isShowPossibleWin = true } = useOtherSettings();

  return (
    <Box direction="column" className={styles.shortRegNotificationContainer}>
      <Box>
        <PreOrderButton isPreorderOnly={isPreorderOnly} />
        <Button
          data-role="betslip-button-additional-info"
          actionType="color3"
          size="l"
          fullWidth={true}
          disabled={isSettingsOpen}
          onClick={handleClick}
        >
          <Box direction="column" align="center">
            <AText component="span" breed="BU">
              {text}
            </AText>
            {possibleWin > 0 && isShowPossibleWin && (
              <Box align="center" justify="center">
                <AText
                  transform="initial"
                  size="s"
                  breed="R"
                  color="btn_primary_txt_color_3"
                >
                  {t('web.betslip.button.possiblewin')}
                </AText>
                &nbsp;
                <Amount
                  data-role="betslip-possible-win-numbers"
                  amount={`${possibleWin} ${currency}`}
                  noFormattedAmount={possibleWin}
                  currentAmountSize="s"
                  convertedAmountSize="s"
                  currentAmountColor="btn_primary_txt_color_3"
                  convertedAmountColor="btn_primary_txt_color_3"
                  currentAmountBreed="B"
                  currentCurrencyBreed="B"
                />
              </Box>
            )}
          </Box>
        </Button>
      </Box>
    </Box>
  );
};
