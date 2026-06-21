import { FC } from 'react';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

type BonusesListHeaderType = {
  title: string;
};

export const BonusesListHeader: FC<BonusesListHeaderType> = ({ title }) => {
  const { t } = useI18n();

  return (
    <Box padding="0 0 m 0">
      <AText breed="B" color="txt_color_1" size="xl">
        {t(`header.${title}`)}
      </AText>
    </Box>
  );
};
