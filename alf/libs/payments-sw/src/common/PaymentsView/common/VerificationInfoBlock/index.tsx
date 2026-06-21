import { ReactElement } from 'react';
import clsx from 'clsx';
import { AText, Box, Button } from '@alf/uikit';
import {
  ADDITIONAL_INFO_DOC_TYPE_OTHER_NO_EMAIL_CODE,
  useStatuses
} from '@namespace/account';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useHistory } from '@namespace/router';
import { useUserOptions, useUserStore } from '@namespace/user/src/store';
import {
  VERIFICATION_STATUS_ADDITIONAL_INFO_BY_CODE,
  VERIFICATION_STATUS_TEXT
} from './constants';

import styles from './index.module.css';

type VerificationStatusInfo = {
  title: string;
  subTitle: string;
  subTitle2?: string;
  additionalText: string;
  button:
    | {
        text: string;
        linkTo: string;
      }
    | '';
};

const EMPTY_STATUS_INFO: VerificationStatusInfo = {
  title: '',
  subTitle: '',
  additionalText: '',
  button: { text: '', linkTo: '' }
};

export const VerificationInfoBlock = (): ReactElement => {
  const { t } = useI18n();
  const { push } = useHistory();
  const email = useUserStore('email');
  const { additionalInfoDocTypeOther } = useUserOptions([
    'additionalInfoDocTypeOther'
  ]);
  const { isShowFSTextForVerification = false } = useOtherSettings();
  const generalRoutes = useGeneralRoutes();
  const { documentStatusFormatStatus: status } = useStatuses({
    isOtherSensitive: true
  });

  const statusInfo: VerificationStatusInfo =
    additionalInfoDocTypeOther === ADDITIONAL_INFO_DOC_TYPE_OTHER_NO_EMAIL_CODE
      ? ((
          VERIFICATION_STATUS_ADDITIONAL_INFO_BY_CODE as Partial<
            Record<number, VerificationStatusInfo>
          >
        )[Number(additionalInfoDocTypeOther)] ?? EMPTY_STATUS_INFO)
      : ((
          VERIFICATION_STATUS_TEXT as Partial<
            Record<number, VerificationStatusInfo>
          >
        )[Number(status)] ?? EMPTY_STATUS_INFO);
  const { title, subTitle, subTitle2, additionalText, button } = statusInfo;

  const onClick = () => {
    if (button && button.linkTo) {
      push(generalRoutes[button.linkTo]);
    }
  };

  return (
    <Box className={styles.wrapper}>
      <Box className={styles.bg} />
      <Box className={clsx([styles.borderElement, styles.borderTop])} />
      <Box className={clsx([styles.borderElement, styles.borderBottom])} />
      <Box className={styles.content}>
        <Box>
          <Box align="center" right="m">
            <Icon color="po_menutxt_color_3" name="icons/user_menu/balance" />
          </Box>

          <Box direction="column" justify="center">
            <AText breed="B" size="m" color="po_txt_color_1">
              {t(title)}
            </AText>
            {!!subTitle && (
              <AText breed="B" size="m" color="po_txt_color_1">
                {t(subTitle, [email])}
              </AText>
            )}
            {!!subTitle2 && (
              <AText breed="B" size="m" color="po_txt_color_1">
                {t(subTitle2)}
              </AText>
            )}
            {isShowFSTextForVerification && additionalText && (
              <AText breed="B" size="m" color="po_txt_color_1">
                {t(additionalText)}
              </AText>
            )}
          </Box>
        </Box>

        {!!button && (
          <Box className={styles.buttonContainer}>
            <Button
              fullWidth={true}
              onClick={onClick}
              contentClass={styles.button}
              size="l"
            >
              <Box gap="s" align="center">
                <Icon name="icons/general/state/not_verified2" size="l" />
                <AText>{t(button.text)}</AText>
              </Box>
              <Icon name="icons/general/right_s" size="s" />
            </Button>
          </Box>
        )}
      </Box>
    </Box>
  );
};
