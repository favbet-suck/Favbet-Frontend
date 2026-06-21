import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { useCryptoWallets } from '@namespace/user/src/store';

export const Tax = ({ targetCurrency = '' }) => {
  const { t } = useI18n();
  const { baseBalance } = useCryptoWallets(targetCurrency);

  return (
    <Box gap="ms" direction="column" top="s">
      <Box direction="column" gap="s">
        <Box justify="between">
          <AText size="s" color="input_help_txt">
            {t('web.offramp.input.amount.hint.1')}
            &nbsp;
            <AText size="s" breed="R" color="input_help_txt">
              {`${targetCurrency} ${Number(baseBalance).toFixed(8)}`}
            </AText>
          </AText>
        </Box>
      </Box>
    </Box>
  );
};
