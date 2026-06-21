import { InfoMessage } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

export const TaxComponentTitle = () => {
  const { t } = useI18n();

  return (
    <InfoMessage breed="B">{t('web.balance.deposit.tax.title')}</InfoMessage>
  );
};
