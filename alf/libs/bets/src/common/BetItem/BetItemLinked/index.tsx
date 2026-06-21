import { AText, Box, EventGroupLabel } from '@alf/uikit';
import { useBetslipStore } from '@namespace/betslip/src/store';
import { useSportsSettings } from '@namespace/cms';
import { useOutcomeCalculation } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { SportIcon, SportIconId } from '@namespace/icons2';
import { MARKET_TEMPLATE_IDS_LIST, SPORT_IDS } from '@namespace/sports';
import {
  BET_ITEM_PLACE,
  BET_TYPES,
  BONUS_SPORT_ID,
  ODDS_TYPE_MAP,
  SERVICE_IDS,
  SERVICE_IDS_TYPES_MAP
} from '../../../constants';
import { convertOutcome } from '../../../utils/convertOutcome';
import { convertOutcomeName } from '../../../utils/convertOutcomeName';
import { BetEventTime } from '../../BetEventTime';
import { BetName } from '../../BetName';
import { DeadHeatDisplay } from '../../DeadHeatDisplay';
import { StatusIcon } from '../../StatusIcon';
import { BetItemLinkedProps } from '../../types';

import styles from '../index.module.css';

export const BetItemLinked = ({
  cardItemResult = '',
  cardCoefType = '',
  isShowOddsType = true,
  isConvertOutcomeName = true,
  cardType,
  marketName,
  resultTypeName,
  eventDt,
  eventName,
  outcomeName,
  outcomeCoef,
  serviceId,
  sportId,
  marketTemplateId = '',
  eventGroup,
  isShowEventGroup = false,
  fixed = false,
  classNames = {},
  isBonus,
  place = BET_ITEM_PLACE.PO_BETS_HISTORY,
  effectiveCoef,
  categoryId
}: BetItemLinkedProps) => {
  const { t } = useI18n();
  const oddsType = useBetslipStore('oddsType');
  const showFixed =
    fixed &&
    [BET_TYPES.SYSTEM, BET_TYPES.MULTI_SYSTEM].includes(Number(cardType));
  const { showPercentageForMultipleDay = true } = useSportsSettings();
  let outcomeToFixed: string | number | null | undefined =
    outcomeCoef?.toFixed(2);
  const { containerClassName = '' } = classNames;

  if (
    cardCoefType &&
    cardCoefType !== ODDS_TYPE_MAP.DECIMAL &&
    cardCoefType !== ODDS_TYPE_MAP.MALAYSIAN
  ) {
    outcomeToFixed = convertOutcome(
      outcomeCoef,
      Number(marketTemplateId),
      cardCoefType
    );
  } else if (
    !cardCoefType &&
    oddsType !== ODDS_TYPE_MAP.DECIMAL &&
    oddsType !== ODDS_TYPE_MAP.MALAYSIAN
  ) {
    outcomeToFixed = convertOutcome(
      outcomeCoef,
      Number(marketTemplateId),
      oddsType
    );
  }

  const outcomeCalculation = useOutcomeCalculation();
  const coefficient = outcomeCalculation(outcomeToFixed);

  const coefType = cardCoefType || oddsType;
  const isConvertibleMarketTemplateId = MARKET_TEMPLATE_IDS_LIST.includes(
    Number(marketTemplateId)
  );
  const shortCoefType = !isConvertibleMarketTemplateId
    ? ''
    : [
        coefType === ODDS_TYPE_MAP.DECIMAL && `(${t('coefTypes.short.euro')})`,
        coefType === ODDS_TYPE_MAP.HONG_KONG && `(${t('coefTypes.short.hk')})`,
        coefType === ODDS_TYPE_MAP.MALAYSIAN &&
          `(${t('coefTypes.short.malay')})`
      ]
        .filter(Boolean)
        .join('');

  const safeEventGroup =
    eventGroup !== null && eventGroup !== undefined
      ? String(eventGroup)
      : undefined;
  const safeEventName =
    eventName !== null && eventName !== undefined ? String(eventName) : '';
  const safeMarketName =
    marketName !== null && marketName !== undefined ? String(marketName) : '';
  const safeResultTypeName =
    resultTypeName !== null && resultTypeName !== undefined
      ? String(resultTypeName)
      : '';
  const safeOutcomeName =
    outcomeName !== null && outcomeName !== undefined
      ? String(outcomeName)
      : '';

  const correctOutcomeName = isConvertOutcomeName
    ? convertOutcomeName(safeOutcomeName, true)
    : safeOutcomeName;

  return (
    <Box className={`${styles.betItem} ${containerClassName}`}>
      <Box direction="column" className={styles.outcomeWrapper}>
        {isBonus && !showPercentageForMultipleDay ? (
          <Box justify="between" padding="0 0 0 s" align="center" flex="1">
            <Box align="center" gap="s">
              <SportIcon
                className={styles.bonusIcon}
                sportId={sportId as SportIconId}
                size="s"
              />
              <Box direction="column" className={styles.outcome}>
                <AText
                  data-role="outcome-name"
                  size="s"
                  breed="B"
                  color={
                    BET_ITEM_PLACE.BET_SLIP === place
                      ? 'betslip_txt_color_1'
                      : 'po_txt_color_1'
                  }
                >
                  {eventName}
                </AText>
              </Box>
            </Box>
            <Box
              className={styles.outcomeCoefContainer}
              data-role="outcome-coef"
              gap="xxs"
            >
              <DeadHeatDisplay effectiveCoef={Number(effectiveCoef)} />
              <AText size="m" breed="B" className={styles.outcomeCoef}>
                {coefficient}
              </AText>
            </Box>
          </Box>
        ) : (
          <>
            <Box justify="between" align="start" className={styles.header}>
              <Box className={styles.sportInfo}>
                {isShowEventGroup && eventGroup ? (
                  <EventGroupLabel eventGroup={safeEventGroup} />
                ) : null}
                <BetName
                  name={safeEventName}
                  eventGroup={safeEventGroup}
                  isShowEventGroup={isShowEventGroup}
                  live={serviceId === SERVICE_IDS[SERVICE_IDS_TYPES_MAP.LIVE]}
                />
                <BetEventTime eventDt={eventDt} />
              </Box>
              <StatusIcon
                cardItemResult={cardItemResult}
                className={styles.outcomeIcon}
                data-role="outcome-status-icon"
              />
            </Box>
            <Box justify="between" align="center" flex="1">
              <Box padding="xs s 0" align="center" gap="s">
                <SportIcon
                  sportId={
                    (sportId === SPORT_IDS.CYBERSPORT
                      ? Number(categoryId) || sportId // sport id as default if there is no category id
                      : sportId) as SportIconId
                  }
                  size="s"
                />
                <Box direction="column" className={styles.outcome}>
                  {sportId !== BONUS_SPORT_ID && (
                    <Box
                      data-role="outcome-market-name"
                      className={styles.marketName}
                    >
                      <AText
                        size="s"
                        color={
                          BET_ITEM_PLACE.BET_SLIP === place
                            ? 'betslip_txt_color_1'
                            : 'po_txt_color_1'
                        }
                      >
                        {`${safeMarketName} / ${safeResultTypeName}`}
                      </AText>
                    </Box>
                  )}

                  <AText
                    data-role="outcome-name"
                    size="s"
                    breed="B"
                    color={
                      BET_ITEM_PLACE.BET_SLIP === place
                        ? 'betslip_txt_color_1'
                        : 'po_txt_color_1'
                    }
                  >
                    {`${correctOutcomeName} ${
                      isShowOddsType ? shortCoefType : ''
                    }`}
                  </AText>
                </Box>
              </Box>
              <Box
                className={styles.outcomeCoefContainer}
                data-role="outcome-coef"
                align="center"
                gap="xxs"
              >
                <DeadHeatDisplay effectiveCoef={Number(effectiveCoef)} />
                {showFixed && (
                  <Box
                    align="center"
                    justify="center"
                    padding="xs s"
                    className={styles.fixMarker}
                  >
                    <AText breed="BU" size="xs" className={styles.fixText}>
                      {t('betslip.list.fix')}
                    </AText>
                  </Box>
                )}
                <AText
                  size="m"
                  breed="B"
                  className={styles.outcomeCoef}
                  color={
                    BET_ITEM_PLACE.BET_SLIP === place
                      ? 'betslip_txt_color_1'
                      : 'po_txt_color_1'
                  }
                >
                  {coefficient}
                </AText>
              </Box>
            </Box>
          </>
        )}
      </Box>
    </Box>
  );
};
