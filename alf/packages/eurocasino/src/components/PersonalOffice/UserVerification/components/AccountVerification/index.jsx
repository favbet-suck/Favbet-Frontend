import { AText, Box, Button } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useVerificationSubmit } from '../../hooks/useVerificationSubmit';

import styles from './index.module.css';

export const AccountVerification = () => {
  const { t } = useI18n();
  const onSubmit = useVerificationSubmit();

  return (
    <Box
      className={styles.wrapper}
      padding="s"
      justify="between"
      gap="s"
      direction="column"
      width="100%"
    >
      <Box gap="s" align="center" bottom="xs">
        <Box>
          <Icon
            name="icons/general/item/shield_verification_error"
            size="xl"
            alt={t('web.profile.verification.methods.photo.lable')}
            color="po_txt_color_1"
          />
        </Box>
        <AText breed="B" color="po_txt_color_1">
          {t('web.profile.verification.methods.photo.lable')}
        </AText>
      </Box>
      <Button
        intent="primary"
        actionType="color1"
        size="xl"
        onClick={() => onSubmit({ method: 'photo' })}
      >
        {t('web.documents.verification.buttons.submit')}
      </Button>
    </Box>
  );
};
