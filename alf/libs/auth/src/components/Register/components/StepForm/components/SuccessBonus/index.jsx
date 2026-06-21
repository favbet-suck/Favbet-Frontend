import { useCallback } from 'react';
import { AText, Box } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { useStepperCtxStore } from '@namespace/common';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';
import { HTMLSnippet } from '@namespace/snippets';
import { useLogin } from '@namespace/user';

import styles from './index.module.css';

const SuccessBonus = ({ snippetId, replenishBalanceLink = '' }) => {
  const { t } = useI18n();
  const { createWallet } = useGeneralRoutes();
  const { login } = useLogin();
  const { password, email } = useStepperCtxStore('formData');

  const handleLinkClick = useCallback(() => {
    login({
      username: email,
      password,
      nextPage: replenishBalanceLink || createWallet
    });
  }, [replenishBalanceLink, createWallet]);

  return (
    <Box direction="column" className={styles.wrapper}>
      {snippetId && <HTMLSnippet snippetId={snippetId} />}
      <LocalizedLink
        onClick={handleLinkClick}
        to={replenishBalanceLink || createWallet}
        className={styles.createWallet}
        data-role="success-page-deposit-btn"
      >
        <AText breed="BU" size="xl" className={styles.createWalletText}>
          {t('shortReg.createWallet')}
        </AText>
        <Image name="payments/visa_mastercard_goriz" alt="" />
      </LocalizedLink>
    </Box>
  );
};

export default SuccessBonus;
