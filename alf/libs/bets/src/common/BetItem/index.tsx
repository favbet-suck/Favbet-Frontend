import { LocalizedLink } from '@namespace/i18n';
import { SPORT_IDS, useEventLink } from '@namespace/sports';
import { VIRTUAL_SPORT_IDS } from '@namespace/virtual-sports';
import {
  IS_WIDGET,
  POST_MESSAGE_TYPES,
  usePostMessage
} from '@namespace/widget';
import { BetItemProps } from '../types';
import { BetItemLinked } from './BetItemLinked';

import styles from './index.module.css';

export const BetItem = (props: BetItemProps) => {
  const { sportId, eventId, serviceId, hasLink = true } = props;
  const { SHOW_BETSLIP_INFO_BOX } = POST_MESSAGE_TYPES;
  const { postMessage } = usePostMessage();
  const linkToEvent = useEventLink({
    eventId,
    event: { sportId, serviceId }
  });
  // filtering Bonus and VirtualSport bets
  if (
    !hasLink ||
    sportId === SPORT_IDS.BONUS ||
    VIRTUAL_SPORT_IDS.includes(Number(sportId))
  ) {
    return <BetItemLinked {...props} isBonus={sportId === SPORT_IDS.BONUS} />;
  }

  return (
    <LocalizedLink
      to={linkToEvent}
      className={styles.link}
      {...(IS_WIDGET
        ? { onClick: () => postMessage(SHOW_BETSLIP_INFO_BOX, '') }
        : {})}
    >
      <BetItemLinked {...props} />
    </LocalizedLink>
  );
};
