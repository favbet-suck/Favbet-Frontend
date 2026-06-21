import { InfoMessage } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

const OUGTaxInfo = () => {
  const { t } = useI18n();

  return (
    <InfoMessage breed="B">
      {t('personaloffice.balance.sw.deposit.header.additionalinfo')}
    </InfoMessage>
  );
};

export default OUGTaxInfo;
