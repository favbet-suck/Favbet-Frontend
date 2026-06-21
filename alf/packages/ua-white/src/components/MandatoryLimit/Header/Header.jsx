import { AText, Box } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';

const Header = () => {
  const { isDesktop } = useDeviceStore();
  const { t } = useI18n();

  return (
    <Box direction="column" align="center" gap="m">
      <Image name="general/responsible" alt="" />

      <AText breed="B" size={isDesktop ? '3xl' : '2xl'} color="line_txt_3">
        {t('web.responsiblegambling.simplifiedinterface.title')}
      </AText>

      <AText breed="R" size="m" color="txt_color_2" align="center">
        {t('web.responsiblegambling.simplifiedinterface.description1')}
        &nbsp;
        <AText breed="B" size="m" color="txt_color_2">
          {t('web.responsiblegambling.simplifiedinterface.description2')}
          &nbsp;
        </AText>
        {t('web.responsiblegambling.simplifiedinterface.description3')}
      </AText>
    </Box>
  );
};

export default Header;
