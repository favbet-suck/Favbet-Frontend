import { AText } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import style from './index.module.css';

type HeaderProps = {
  cardDt: number;
  cardId: number;
};

export const Header = ({ cardDt, cardId }: HeaderProps) => {
  const { f } = useI18n();
  const DATE_FORMATS_TYPES = f.getFormats();

  const dateTime = f.getDateTime({
    date: cardDt * 1000
  });

  return (
    <div className={style.header}>
      <div className={style.logoWrapper}>
        <img src="/images/share-bets/logo.svg" alt="logo" />
      </div>
      <div>
        <div className={style.timeWrapper}>
          <div className={style.time}>
            <Icon
              name="icons/general/item/calendar"
              size="xs"
              color="txt_color_3"
            />
            <AText size="xs" breed="R" color="txt_color_3">
              {dateTime.toFormat(DATE_FORMATS_TYPES.dd_MM_yyyy)}
            </AText>
          </div>
          <div className={style.time}>
            <Icon
              name="icons/general/item/clock-bets"
              size="xs"
              color="txt_color_3"
            />
            <AText size="xs" breed="R" color="txt_color_3">
              {dateTime.toFormat(DATE_FORMATS_TYPES.EVENTS_DETAILS_TIME)}
            </AText>
          </div>
        </div>
        <div className={style.idWrapper}>
          <AText size="2xs" breed="R" color="txt_color_3">
            ID {cardId}
          </AText>
        </div>
      </div>
    </div>
  );
};
