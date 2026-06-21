import React from 'react';
import { AText } from '@alf/uikit';
import { useSiteSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { BetElement } from '../../../../../../store';
import { ResultIcon } from '../../../../../BetDetails2/components/DetailsInfoBlock/components/ResultIcon';
import { getFormatedDate, getSummaryStats } from './utils';

import style from './index.module.css';

type BetsProps = {
  elements: BetElement[];
};

export const Bets = ({ elements }: BetsProps) => {
  const { t, f } = useI18n();
  const {
    otherSettings: {
      userSettings: { isShowShareBetFixLabel }
    }
  } = useSiteSettings();

  const slicedItems = elements.slice(4);
  const summaryStats = getSummaryStats(slicedItems, t);

  return (
    <div className={style.bets}>
      {elements.slice(0, 4).map((bet, index) => {
        const outcomeCoefValue = Number(bet.outcomeCoef ?? 0);
        const eventDtValue = typeof bet.eventDt === 'number' ? bet.eventDt : 0;
        return (
          <div key={bet.eventId ?? index} className={style.bet}>
            <div className={style.eventHeader}>
              <div className={style.eventName}>
                <AText
                  breed="BU"
                  size="s"
                  color="betslip_txt_color_1"
                  transform="initial"
                >
                  {bet.sportName ?? ''} |{' '}
                </AText>
                <AText breed="R" size="s" color="betslip_txt_color_1">
                  {bet.eventName ?? ''}
                </AText>
              </div>
              <AText breed="R" size="xs" color="betslip_txt_color_1">
                {getFormatedDate({
                  value: eventDtValue,
                  f
                })}
              </AText>
            </div>
            <div className={style.eventDetails}>
              <div className={style.eventResult}>
                <ResultIcon
                  eventResult={String(bet.carditemResult ?? '')}
                  size="xs"
                />
                <div>
                  <AText
                    breed="R"
                    size="s"
                    color="po_txt_color_1"
                    component="div"
                  >
                    {bet.marketName ?? ''} / {bet.resultTypeName ?? ''}
                  </AText>
                  <AText
                    breed="B"
                    size="s"
                    color="po_txt_color_1"
                    component="div"
                  >
                    {bet.outcomeName ?? ''}
                  </AText>
                </div>
              </div>
              <AText
                breed="BU"
                size="m"
                color="po_txt_color_1"
                className={style.coefLabel}
              >
                {isShowShareBetFixLabel && bet.fixed && (
                  <AText
                    className={style.fixLabel}
                    breed="BU"
                    size="xs"
                    color="betslip_txt_color_3"
                  >
                    {t('bets.details.fix')}
                  </AText>
                )}
                {outcomeCoefValue.toFixed(2)}
              </AText>
            </div>
          </div>
        );
      })}
      {slicedItems.length > 0 && (
        <div className={style.shortInfo}>
          <AText breed="BU" size="l" color="po_txt_color_1" align="center">
            +{slicedItems.length}{' '}
            {t(
              `web.bets.betssport.sharebet.otherevents.label.${slicedItems.length === 1 ? '1' : '2'}`
            )}{' '}
            ({summaryStats})
          </AText>
        </div>
      )}
    </div>
  );
};
