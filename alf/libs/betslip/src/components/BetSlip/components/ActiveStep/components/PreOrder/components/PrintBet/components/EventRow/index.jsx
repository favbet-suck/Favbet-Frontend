import { MATCH_TYPES } from '@namespace/bets/src/constants';
import { useI18n } from '@namespace/i18n';

import styles from '../../index.module.css';

const EventRow = ({
  betDetails,
  eventName,
  eventLinePosition,
  isPreOrderDone
}) => {
  const {
    market_name: marketName,
    result_type_name: resultTypeName,
    tournament_name: tournamentName,
    outcome_short_name: outcomeShortName,
    outcome_coef: outcomeCoef,
    sport_name: sportName,
    category_name: categoryName,
    service_id: serviceId,
    event_dt: eventDate,
    fixed,
    isBonus
  } = betDetails;
  const { t, f } = useI18n();
  const DATE_FORMATS_TYPES = f.getFormats();
  if (!isPreOrderDone) {
    return null;
  }

  const itemName = isBonus
    ? `#${eventLinePosition} |
    ${sportName} |
    ${eventName}`
    : `${fixed ? `${t('bets.betsDetails.table.fix')} | ` : ''}
    #${eventLinePosition} |
    ${MATCH_TYPES[serviceId] ? `${t(MATCH_TYPES[serviceId])} |` : ''}
    ${sportName} |
    ${categoryName} |
    ${tournamentName} | `;

  return (
    <tr>
      <td className={styles.dataCell}>
        <div className={styles.eventInfo}>
          {itemName}
          {!isBonus && <span className={styles.eventName}>{eventName}</span>}
        </div>
        {!isBonus && (
          <div className={styles.betInfo}>
            <span className={styles.marketName}>{`${marketName}: `}</span>
            <span>{`${outcomeShortName} (${resultTypeName})`}</span>
          </div>
        )}
      </td>
      <td className={styles.dataCell}>
        <div className={styles.date}>
          {f
            .getDateTime({ date: eventDate })
            ?.toFormat(DATE_FORMATS_TYPES.MY_BETS_DATE)}
        </div>
        <div className={styles.date}>
          {f
            .getDateTime({ date: eventDate })
            ?.toFormat(DATE_FORMATS_TYPES.BET_SLIP_TIME)}
        </div>
        <div className={styles.odds}>{outcomeCoef.toFixed(2)}</div>
      </td>
    </tr>
  );
};

export default EventRow;
