import { ATextSizeProps } from '@alf/uikit';
import { PROMO_TYPES } from '../../constants';
import { PromotionType } from '../../store/types';
import CommonDateTime from './components/CommonDateTime';
import ScheduleDateTime from './components/ScheduleDateTime';

type DateTimeProps = {
  promoData: PromotionType;
  showTimerInsteadPeriod: boolean;
  isRecentlyPromo?: boolean;
  dateTextColor?: string;
  dateTextSize?: ATextSizeProps;
  activePromoType: string;
  onScheduleTimerTypeChange?: (timerType: string) => void;
  isPromoDetailsPage?: boolean;
  timerTitleColor?: string;
  classNames?: Record<string, string>;
};

const DateTime = ({
  promoData,
  showTimerInsteadPeriod,
  isRecentlyPromo = false,
  dateTextColor,
  dateTextSize,
  activePromoType = PROMO_TYPES.promotion,
  onScheduleTimerTypeChange,
  isPromoDetailsPage = false,
  timerTitleColor,
  classNames = {}
}: DateTimeProps) => {
  const { setSchedule } = promoData;

  return setSchedule ? (
    <ScheduleDateTime
      promoData={promoData}
      showTimerInsteadPeriod={showTimerInsteadPeriod}
      isRecentlyPromo={isRecentlyPromo}
      dateTextColor={dateTextColor}
      dateTextSize={dateTextSize}
      activePromoType={activePromoType}
      onScheduleTimerTypeChange={onScheduleTimerTypeChange}
      isPromoDetailsPage={isPromoDetailsPage}
      timerTitleColor={timerTitleColor}
      classNames={classNames}
    />
  ) : (
    <CommonDateTime
      promoData={promoData}
      showTimerInsteadPeriod={showTimerInsteadPeriod}
      isRecentlyPromo={isRecentlyPromo}
      dateTextColor={dateTextColor}
      dateTextSize={dateTextSize}
      activePromoType={activePromoType}
      isPromoDetailsPage={isPromoDetailsPage}
      timerTitleColor={timerTitleColor}
      classNames={classNames}
    />
  );
};

export default DateTime;
