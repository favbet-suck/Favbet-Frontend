import {
  Accordion,
  AText,
  Box,
  ICONS_LOCATIONS,
  SwiperCarousel
} from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import Tip from './components/Tip';
import { useBettingTips } from './hooks/useBettingTips';

import styles from './index.module.css';

const BettingTips = () => {
  const { t } = useI18n();
  const { isLoading, bettingTips } = useBettingTips();

  if (isLoading || !bettingTips.length) {
    return null;
  }

  return (
    <div className={styles.wrapper}>
      <Accordion
        data-role="betting-tips"
        arrowsLocation={ICONS_LOCATIONS.END}
        arrowsColor="line_header_txt"
        title={
          <Box gap="xs" align="center">
            <Icon name="icons/help/tip" size="m" />
            <AText breed="B" size="m" align="center">
              {t('web.sportsbook.bettingtips.title')}
            </AText>
          </Box>
        }
        withArrows={true}
        isOpenDefault={true}
        classNames={{
          headerClassName: styles.accordionHeader,
          containerClassName: styles.accordionContainer
        }}
      >
        <SwiperCarousel
          className={styles.tipsCarousel}
          rotationInterval={7}
          navigation={{
            arrows: false
          }}
          classNames={{
            container: styles.sliderContainer
          }}
          spaceBetween={8}
          slidesPerView="auto"
        >
          {bettingTips.map((tip) => (
            <Tip key={tip.eventId} {...tip} />
          ))}
        </SwiperCarousel>
      </Accordion>
    </div>
  );
};

export default BettingTips;
