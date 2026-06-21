import clsx from 'clsx';
import { isEmpty } from 'lodash-es';
import { BatchCarousel, Box } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { useUserStore } from '@namespace/user/src/store';
import { AutoSelectableBonusSliderItem } from './components/AutoSelectableBonusSliderItem';
import { BannerNoSuccessfulDeposit } from './components/BannerNoSuccessfulDeposit';
import { BonusItem } from './components/BonusItem';
import { useSelectableBonuses } from './hooks/useSelectableBonuses';
import { sortBonusesByDescendingBonusId } from './utils/sortBonusesByDescendingBonusId';
import { sortFSByAscendingOrder } from './utils/sortFSByAscendingOrder';

import styles from './index.module.css';

export const BonusSlider = ({
  bonusesByType = {},
  handleBonusClick,
  activeBonusSystemBonusId,
  selectedDepositCurrency
}) => {
  const { countOfSuccessfulDeposits = 0 } = useUserStore([
    'countOfSuccessfulDeposits'
  ]);
  const { t, language } = useI18n();
  const { isDesktop, isMobile } = useDeviceStore();
  const { autoSelectableBonuses } = bonusesByType;
  const { freeSpinsBonuses = [] } = autoSelectableBonuses || {};

  const normalizedSelectableBonuses = useSelectableBonuses({
    bonusesByType,
    userCurrency: selectedDepositCurrency
  });

  const selectableBonusesElementsList = sortBonusesByDescendingBonusId(
    normalizedSelectableBonuses,
    selectedDepositCurrency
  ).map((bonus, index) => (
    <BonusItem
      bonus={bonus}
      sliderIndex={index}
      key={bonus.bonusId || bonus.freespinId || bonus.bonusName}
      onClick={handleBonusClick}
      selectedDepositCurrency={selectedDepositCurrency}
      activeBonusId={activeBonusSystemBonusId}
    />
  ));

  const freeSpinsElementsList = sortFSByAscendingOrder(
    freeSpinsBonuses?.filter((bonus) => bonus.incomeDepositMin > 0)
  ).map((bonus) => (
    <AutoSelectableBonusSliderItem
      bonus={bonus}
      key={bonus.bonusId || bonus.freespinId || bonus.bonusName}
      onClick={handleBonusClick}
      selectedDepositCurrency={selectedDepositCurrency}
      isSelected={true}
    />
  ));

  const Element = ({ isDisabledElement, isLeft }) => {
    if (isDisabledElement || !isDesktop) {
      return null;
    }
    return <Box className={clsx([styles.element, isLeft && styles.left])} />;
  };

  return (
    <Box justify="center" className={styles.bonusSliderContentWrapper}>
      <Box
        padding="s 0 m 0"
        className={styles.bonusSliderContent}
        direction="column"
      >
        <BatchCarousel
          language={language}
          LocalizedLink={LocalizedLink}
          showArrowsIfNoScroll={false}
          ShadowElementRight={Element}
          ShadowElementLeft={Element}
          title={t('web.personaloffice.deposit.bonusavailable', [
            selectableBonusesElementsList.length - 1
          ])}
          classNames={{
            sliderClassName: styles.sliderClassName,
            titleWrapper: styles.titleWrapper,
            slideClassName: styles.slideClassName,
            titleClassName: styles.titleCarousel,
            arrowsWrapper: styles.arrowWrapper
          }}
          spaceBetween={12}
          slidesPerView="auto"
          resetToFirstSlide={selectedDepositCurrency}
        >
          {selectableBonusesElementsList}
        </BatchCarousel>
        {!isEmpty(freeSpinsElementsList) && (
          <Box>
            <BatchCarousel
              language={language}
              LocalizedLink={LocalizedLink}
              showArrowsIfNoScroll={false}
              ShadowElementRight={Element}
              ShadowElementLeft={Element}
              title={t('web.personaloffice.deposit.fsavailable')}
              {...(isMobile && {
                breakpoints: {
                  0: { slidesPerView: 2 },
                  574: { slidesPerView: 3 }
                }
              })}
              classNames={{
                sliderClassName: styles.sliderClassName,
                titleWrapper: styles.titleWrapper,
                titleClassName: styles.titleCarousel,
                slideClassName: styles.freeSpinSlideClassName,
                arrowsWrapper: styles.arrowWrapper
              }}
              spaceBetween={12}
              slidesPerView="auto"
            >
              {freeSpinsElementsList}
            </BatchCarousel>
          </Box>
        )}
        {countOfSuccessfulDeposits === 0 && <BannerNoSuccessfulDeposit />}
      </Box>
    </Box>
  );
};
