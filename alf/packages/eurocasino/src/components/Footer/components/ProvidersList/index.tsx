// import { Icon } from '@namespace/icons2';
import clsx from 'clsx';
import { Box, SwiperCarousel } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { LocalizedLink } from '@namespace/i18n';
import { OtherSettingsFooter } from '../../types';

import styles from './index.module.css';

const providersList = [
  {
    providerName: '3-oaks',
    isLive: false
  },
  {
    providerName: 'playson',
    isLive: false
  },
  {
    providerName: 'paterplay',
    isLive: false
  },
  {
    providerName: 'spinomenal',
    isLive: false
  },
  {
    providerName: 'champion',
    isLive: false
  },
  {
    providerName: 'pg-soft',
    isLive: false
  },
  {
    providerName: 'wazdan',
    isLive: false
  },
  {
    providerName: 'yggdrasil',
    isLive: false
  },
  {
    providerName: 'ruby-play',
    isLive: false
  },
  {
    providerName: 'thunderkick',
    isLive: false
  },
  {
    providerName: 'netent',
    isLive: false
  },
  {
    providerName: 'barbara-bang',
    isLive: false
  },
  {
    providerName: 'gamzix',
    isLive: false
  },
  {
    providerName: 'turbo-games',
    isLive: false
  },
  {
    providerName: 'chilli-games',
    isLive: false
  },
  {
    providerName: 'evoplay',
    isLive: false
  },
  {
    providerName: 'amigo',
    isLive: false
  },
  {
    providerName: 'platipus',
    isLive: false
  },
  {
    providerName: 'betsolutions',
    isLive: false
  },
  {
    providerName: 'red-rake',
    isLive: false
  },
  {
    providerName: 'betterlive',
    isLive: true
  },
  {
    providerName: 'evolution',
    isLive: true
  },
  {
    providerName: 'enjoygaming',
    isLive: true
  },
  {
    providerName: 'endorphina',
    isLive: false
  },
  {
    providerName: 'softswiss_amatic',
    isLive: false
  },
  {
    providerName: 'red-tiger',
    isLive: false
  },
  {
    providerName: 'fazi',
    isLive: false
  },
  {
    providerName: 'onlyplay',
    isLive: false
  },
  {
    providerName: 'spribe',
    isLive: false
  },
  {
    providerName: 'gameart',
    isLive: false
  },
  {
    providerName: 'kalamba',
    isLive: false
  },
  {
    providerName: 'kagaming',
    isLive: false
  },
  {
    providerName: 'ct-gaming',
    isLive: false
  },
  {
    providerName: 'mrslotty',
    isLive: false
  }
];

const ProvidersList = () => {
  // const { t } = useI18n();
  const { footer }: { footer: OtherSettingsFooter } = useOtherSettings();
  const { isDesktop } = useDeviceStore();

  const {
    footerProviderList = providersList,
    providersRotationInterval
    // , footerProviderComingSoonList = []
  } = footer || {};
  // const [showOnlyFirstRow, setShowOnlyFirstRow] = useState(true);

  // const toggleRows = () => {
  //   setShowOnlyFirstRow((prevState) => !prevState);
  // };

  return (
    <Box className={clsx(styles.providersListWrapper)} justify="center">
      <SwiperCarousel
        className={styles.sliderContainer}
        navigation={{
          arrows: false
        }}
        rotationInterval={providersRotationInterval}
        animationDuration={500}
        spaceBetween={isDesktop ? 16 : 8}
        slidesPerView="auto"
        circular={true}
      >
        {footerProviderList?.length > 0 &&
          footerProviderList?.map(({ providerName, isLive }) => {
            return (
              <Box
                component={LocalizedLink}
                key={providerName}
                justify="center"
                align="center"
                // @ts-expect-error TODO: same issue with box props here in case when component is passed
                to={`${
                  isLive ? '/live-casino/' : '/casino/'
                }${providerName}/all`}
                className={styles.providerWrap}
              >
                <img
                  src={`/minio/footer/snippets/clubs/new/${providerName}.svg`}
                  alt=""
                  className={styles.icon}
                  color="footer_txt_1"
                />
              </Box>
            );
          })}
      </SwiperCarousel>
      {/* {footerProviderComingSoonList.length > 0 && (
        <Box className={styles.comingSoon} direction="column">
          <Box
            className={styles.comingSoonContainer}
            justify="center"
            align="center"
          >
            <Box component="span" className={clsx(styles.line, styles.right)} />
            <Box className={styles.comingSoonTitle}>
              <AText color="txt_color_5" size="s" breed="RU">
                {t('web.footer.comingSoon.providers')}
              </AText>
            </Box>
            <Box component="span" className={clsx(styles.line, styles.left)} />
          </Box>
          <Box justify="center" gap="ms">
            {footerProviderComingSoonList.map((providerName) => {
              return (
                <Box key={providerName} justify="center">
                  <img
                    src={`/minio/footer/snippets/clubs/new/${providerName}.svg`}
                    alt=""
                    className={styles.icon}
                    color="footer_txt_1"
                  />
                </Box>
              );
            })}
          </Box>
        </Box>
      )} */}
      {/* <Box justify="center">
        <Box className={styles.dropdownIcon} onClick={toggleRows}>
          <Icon
            color="footer_txt_1"
            size="l"
            name={
              showOnlyFirstRow ? 'icons/general/down' : 'icons/general/up'
            }
          />
        </Box>
      </Box> */}
    </Box>
  );
};

export default ProvidersList;
