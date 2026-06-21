import { ReactElement } from 'react';
import clsx from 'clsx';
import { isEmpty } from 'lodash-es';
import { AText, Box, SwiperCarousel } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { BONUS_SLIDER_BONUS_TYPES } from '../../constants';
import {
  NormalizedBsDepositBonus,
  NormalizedCrmDepositFreeSpinBonus
} from '../../types';
import { sortBonusesByAscendingOrder } from '../../utils/sortBonusesByAscendingOrder';
import { sortFSByAscendingOrder } from '../../utils/sortFSByAscendingOrder';
import {
  AutoSelectableBonusSliderItem,
  SelectableBonusSliderItem
} from './components';

import styles from './index.module.css';

type DefaultSelectableBonus = {
  bonusName: string;
  type: 'default';
  bonusId?: undefined;
  freespinId?: undefined;
  isSelectedDeposit?: false;
  triggerSettings?: null;
};
type SelectableBonusType = DefaultSelectableBonus | NormalizedBsDepositBonus;
type AutoSelectableBonusType = NormalizedCrmDepositFreeSpinBonus;
type BonusClickArgs = {
  bonusId?: number;
  type: string;
  isSelectedDeposit?: boolean;
};
type SliderClassNames = {
  contentClassName?: string;
  titleClassName?: string;
  sliderClassName?: string;
};
type BonusesByType = {
  selectableBonuses?: SelectableBonusType[];
  autoSelectableBonuses?: {
    freeSpinsBonuses?: AutoSelectableBonusType[];
  };
};
type BonusSliderV2Props = {
  handleBonusClick: (args: BonusClickArgs) => void;
  activeBonusSystemBonusId?: number | null;
  userCurrency: string;
  depositAmount: number;
  withCheckbox?: boolean;
  classNames?: SliderClassNames;
  bonusesByType?: BonusesByType;
  bonusSwiperProps?: Record<string, unknown>;
  freeSpinSwiperProps?: Record<string, unknown>;
};

export const BonusSliderV2 = ({
  handleBonusClick,
  activeBonusSystemBonusId,
  userCurrency,
  depositAmount,
  withCheckbox = false,
  classNames = {},
  bonusesByType = {},
  bonusSwiperProps = {},
  freeSpinSwiperProps = {}
}: BonusSliderV2Props): ReactElement => {
  const { t } = useI18n();
  const { isMobile } = useDeviceStore();
  const { selectableBonuses = [], autoSelectableBonuses } = bonusesByType;
  const { freeSpinsBonuses = [] } = autoSelectableBonuses || {};

  const sortedSelectableBonuses = sortBonusesByAscendingOrder(
    selectableBonuses,
    userCurrency
  );
  const sortedFreeSpinsBonuses = sortFSByAscendingOrder(freeSpinsBonuses);
  const foundSelectableBonusIndex = sortedSelectableBonuses.findIndex(
    (bonus) =>
      activeBonusSystemBonusId
        ? bonus.isSelectedDeposit
        : bonus.type === BONUS_SLIDER_BONUS_TYPES.DEFAULT
  );
  const activeSelectableBonusIndex =
    foundSelectableBonusIndex !== -1 ? foundSelectableBonusIndex : 0;

  const activeFreeSpinBonus = sortedFreeSpinsBonuses.find(
    (bonus) =>
      depositAmount >= Number(bonus.incomeDepositMin) &&
      depositAmount <= Number(bonus.incomeDepositMax)
  );
  const activeFreeSpinBonusId = activeFreeSpinBonus?.freespinId;
  const activeFreeSpinBonusIdIndex = activeFreeSpinBonus
    ? sortedFreeSpinsBonuses.indexOf(activeFreeSpinBonus)
    : 0;

  const {
    contentClassName = '',
    titleClassName = '',
    sliderClassName = ''
  } = classNames;

  const selectableBonusesElementsList = sortedSelectableBonuses.map((bonus) => (
    <SelectableBonusSliderItem
      bonus={bonus}
      withCheckbox={withCheckbox}
      key={String(bonus.bonusId ?? bonus.bonusName)}
      onClick={handleBonusClick}
      userCurrency={userCurrency}
      depositAmount={depositAmount}
      activeBonusId={activeBonusSystemBonusId}
    />
  ));

  const freeSpinsElementsList = sortedFreeSpinsBonuses.map((bonus) => (
    <AutoSelectableBonusSliderItem
      bonus={bonus}
      key={String(bonus.bonusId ?? bonus.freespinId ?? bonus.bonusName)}
      onClick={handleBonusClick}
      userCurrency={userCurrency}
      isSelected={activeFreeSpinBonusId === bonus.freespinId}
    />
  ));

  return (
    <Box justify="center">
      <Box
        direction="column"
        className={clsx(styles.bonusSliderContent, contentClassName)}
      >
        <Box className={clsx(styles.bonusSliderTitle, titleClassName)}>
          <AText>
            {t('web.personaloffice.deposit.bonusavailable', [
              selectableBonusesElementsList.length - 1
            ])}
          </AText>
        </Box>
        <Box className={clsx(styles.bonusSlider, sliderClassName)}>
          <SwiperCarousel
            autoPlay={false}
            animationDuration={200}
            spaceBetween={8}
            slidesPerView="auto"
            className={styles.slider}
            selectedPanelIndex={isMobile ? activeSelectableBonusIndex : 0}
            {...bonusSwiperProps}
          >
            {selectableBonusesElementsList}
          </SwiperCarousel>
        </Box>
        {!isEmpty(freeSpinsElementsList) && (
          <Box direction="column" padding="m 0">
            <Box className={clsx(styles.bonusSliderTitle, titleClassName)}>
              <AText>{t('web.personaloffice.deposit.fsavailable')}</AText>
            </Box>
            <Box className={clsx(styles.bonusSlider, sliderClassName)}>
              <SwiperCarousel
                autoPlay={false}
                navigation={{ arrows: false }}
                animationDuration={200}
                className={styles.slider}
                spaceBetween={8}
                slidesPerView={freeSpinsElementsList.length === 1 ? 2 : 'auto'}
                selectedPanelIndex={isMobile ? activeFreeSpinBonusIdIndex : 0}
                {...freeSpinSwiperProps}
              >
                {freeSpinsElementsList}
              </SwiperCarousel>
            </Box>
          </Box>
        )}
      </Box>
    </Box>
  );
};
