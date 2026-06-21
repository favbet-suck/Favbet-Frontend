import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

const Header = () => {
  const { t } = useI18n();

  return (
    <Box direction="column" align="center" top="xxl" gap="m">
      <Icon
        name="icons/user_menu/responsible"
        size="4xl"
        color="accent_color_1"
      />

      <AText breed="BU" size="3xl" color="line_txt_3">
        {t('web.responsiblegambling.simplifiedinterface.title')}
      </AText>

      <AText breed="R" size="l" color="line_txt_3" align="center">
        {t('web.responsiblegambling.simplifiedinterface.description1')}
        <AText breed="B" size="l" color="line_txt_3">
          {t('web.responsiblegambling.simplifiedinterface.description2')}
        </AText>
        {t('web.responsiblegambling.simplifiedinterface.description3')}
      </AText>
    </Box>
  );
};

export default Header;
