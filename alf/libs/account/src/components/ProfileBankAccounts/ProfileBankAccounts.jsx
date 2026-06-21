import { Box, Button, EmptyState, InfoMessage } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';
import { PersonalOfficeWrapper } from '../../common';
import { useBankAccounts } from '../../hooks';

import styles from './index.module.css';

const ProfileBankAccounts = () => {
  const { t } = useI18n();
  const { bankAccounts } = useBankAccounts();
  const { bankAccountDetails, bankAccountCreate } = useGeneralRoutes();

  return (
    <Box component={PersonalOfficeWrapper}>
      <Box className={styles.formWrapper} direction="column">
        <InfoMessage icon="info">
          <p>{t('personalOffice.bankAccounts.message.text')}</p>
        </InfoMessage>
        {bankAccounts.length > 0 ? (
          bankAccounts.map((account) => (
            <Button
              className={styles.accountButton}
              intent="tertiary"
              component={LocalizedLink}
              to={`${bankAccountDetails}/${account.id}`}
              key={`link_${account.id}`}
            >
              {account.accountName}
            </Button>
          ))
        ) : (
          <EmptyState
            image={<Image name="general/looking_for" />}
            text={t('personalOffice.bankAccounts.noDetails')}
          />
        )}
        <Box top="l">
          <Button
            intent="primary"
            fullWidth={true}
            component={LocalizedLink}
            to={bankAccountCreate}
          >
            {t('personalOffice.bankAccounts.create')}
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default ProfileBankAccounts;
