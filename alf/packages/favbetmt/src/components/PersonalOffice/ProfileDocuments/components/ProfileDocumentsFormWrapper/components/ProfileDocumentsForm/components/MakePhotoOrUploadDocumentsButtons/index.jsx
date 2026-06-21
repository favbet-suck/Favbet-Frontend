import { useCallback } from 'react';
import { AText, Box, Button } from '@alf/uikit';
import { useConfirmDocuments } from '@namespace/account';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

const MakePhotoOrUploadDocumentsButtons = ({
  size = 'l',
  dataGmt = '',
  'data-role': dataRole = '',
  isDisabled,
  onUploadFiles = () => {},
  disabledMakePhoto
}) => {
  const { t } = useI18n();
  const { isFetching: isFetchingConfirmDocuments, fetchMakePhotoFormUrl } =
    useConfirmDocuments();

  const onMakePhoto = useCallback(() => {
    fetchMakePhotoFormUrl().then((url) => {
      if (url) {
        window.open(url, '_self');
      }
    });
  }, [fetchMakePhotoFormUrl]);

  return (
    <Box top="m" direction="column" className={styles.wrap}>
      <Button
        onClick={onMakePhoto}
        data-gmt={dataGmt}
        data-role={dataRole}
        intent="primary"
        actionType="color3"
        size={size}
        className={`${styles.button}`}
        processing={isFetchingConfirmDocuments}
        disabled={disabledMakePhoto}
      >
        <Icon
          className={styles.icon}
          color="btn_primary_txt_color_3"
          name="icons/general/action/photo"
          size="s"
        />
        {t('personalOffice.documents.verification.makePhoto')}
      </Button>
      <AText
        size="s"
        color="po_txt_color_3"
        className={styles.makePhotoInfo}
        align="center"
      >
        {t('personalOffice.documents.verification.makePhotoInfo')}
      </AText>
      <AText size="s" color="po_txt_color_3" align="center">
        {t('personalOffice.documents.verification.or')}
      </AText>
      <Button
        actionType="color3"
        onClick={onUploadFiles}
        data-gmt={dataGmt}
        data-role={dataRole}
        size={size}
        intent="secondary"
        className={`${styles.buttonUploadImage}`}
        disabled={!isDisabled}
      >
        <Icon
          className={styles.icon}
          color="btn_secondary_color_3"
          name="icons/general/action/upload"
          size="s"
        />
        {t('personalOffice.documents.verification.uploadImage')}
      </Button>
      <AText size="s" color="po_txt_color_3" align="center">
        {t('personalOffice.documents.verification.uploadImageInfo')}
      </AText>
    </Box>
  );
};

export default MakePhotoOrUploadDocumentsButtons;
