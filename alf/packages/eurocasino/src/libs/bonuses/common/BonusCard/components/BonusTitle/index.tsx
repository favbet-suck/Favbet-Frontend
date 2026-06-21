import { FC } from 'react';
import { AText, ATextSizeProps } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from '../../index.module.css';

type BonusTitleType = {
  isBsBonus?: boolean;
  id?: string | number;
  name: string;
  color?: string;
  breed?: 'R' | 'RU' | 'B' | 'BU';
  size?: ATextSizeProps;
  align?: 'left' | 'right' | 'center';
};

export const BonusTitle: FC<BonusTitleType> = ({
  isBsBonus,
  id,
  name,
  ...props
}) => {
  const { t } = useI18n();

  return (
    <AText
      color="accent_color_2"
      breed="BU"
      size="s"
      className={styles.title}
      breakWord="keep-all"
      overflow="ellipsis"
      {...props}
    >
      {t(`content.bonus.template.name.${isBsBonus ? 'bs.' : ''}${id}`, name)}
    </AText>
  );
};
