import { AText } from '@alf/uikit';
import { PREWAGER_BONUS_TYPE } from '@namespace/bonuses';
import { useI18n } from '@namespace/i18n';

export const BonusTitle = ({ bonusType, id, name, ...props }) => {
  const { t } = useI18n();

  return (
    <AText color="po_txt_color_1" breed="BU" size="m" {...props}>
      {t(
        `content.bonus.template.name.${
          bonusType === PREWAGER_BONUS_TYPE ? 'bs.' : ''
        }${id}`,
        name
      )}
    </AText>
  );
};
