import { FC } from 'react';
import clsx from 'clsx';
import { AText } from '@alf/uikit';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { GAMBLING_BLOCKS } from '../../../../constants';

import styles from './index.module.css';

type GamblingBlockProps = {
  type: string;
  className?: string;
};

const GamblingBlock: FC<GamblingBlockProps> = ({ type, className }) => {
  const { t } = useI18n();
  const { title = '', link = '' } = GAMBLING_BLOCKS[type] || {};

  return (
    <LocalizedLink to={link} className={clsx(styles.wrapper, className)}>
      <AText size="m" breed="BU">
        {t(title)}
      </AText>
      <Icon size="s" name="icons/general/right_s" />
    </LocalizedLink>
  );
};

export default GamblingBlock;
