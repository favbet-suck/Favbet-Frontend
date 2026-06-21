import clsx from 'clsx';
import { AText, InfoMessage } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export const HelpText = ({ text, classNames = {}, showIcon = true }) => {
  const { t } = useI18n();
  const { infoMessageWrapperClassName = '', infoMessageTextClassName = '' } =
    classNames;

  return (
    <InfoMessage
      color="input_border_focus_1"
      icon={showIcon ? 'icons/general/state/info' : null}
      className={clsx(styles.infoMsgWrapper, infoMessageWrapperClassName)}
      iconWrapClassName={styles.iconWrap}
    >
      <AText color="txt_color_1" className={infoMessageTextClassName}>
        {t(text)}
      </AText>
    </InfoMessage>
  );
};
