import { useCallback } from 'react';
import { AText, Box } from '@alf/uikit';
import { PersonalOfficeWrapper, useConfirmDocuments } from '@namespace/account';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { VerificationCollapse } from '../../components/VerificationCollapse';

import styles from './index.module.css';

export const AccountVerification = () => {
  const { t } = useI18n();

  const { isFetching: isFetchingBankID, fetchBankIDFormUrl } =
    useConfirmDocuments();

  const { isFetching: isFetchingMakePhoto, getUrl } = useConfirmDocuments();

  const onMakePhotoVerifying = useCallback(() => {
    getUrl().then((url) => {
      if (url) {
        window.open(url, '_self');
      }
    });
  }, [getUrl]);

  const onBankIDVerifying = useCallback(async () => {
    const url = await fetchBankIDFormUrl();

    if (url) {
      window.location.href = url;
    }
  }, [fetchBankIDFormUrl]);

  return (
    <Box
      direction="column"
      component={PersonalOfficeWrapper}
      className={styles.wrapper}
    >
      <AText
        breed="RU"
        size="m"
        color="po_txt_color_1"
        className={styles.title}
      >
        {t('web.profile.verification.methods.title')}
      </AText>
      <Box direction="column" className={styles.verificationContainer}>
        <VerificationCollapse
          iconComponent={<Box className={styles.bankidLogo} />}
          title="web.profile.verification.methods.bankid.lable"
          description="web.profile.verification.methods.bankid.description"
          descImage="general/banks_logo_list"
          buttonText="web.profile.verification.methods.bankid.button"
          processing={isFetchingBankID}
          onButtonClick={onBankIDVerifying}
        />
        <VerificationCollapse
          iconComponent={
            <Icon name="icons/general/file" size="4xl" color="bg_color_4" />
          }
          iconColor="bg_color_4"
          title="web.profile.verification.methods.photo.lable"
          description="web.profile.verification.methods.photo.description"
          buttonText="web.profile.verification.methods.photo.button"
          processing={isFetchingMakePhoto}
          onButtonClick={onMakePhotoVerifying}
        />
      </Box>
    </Box>
  );
};
