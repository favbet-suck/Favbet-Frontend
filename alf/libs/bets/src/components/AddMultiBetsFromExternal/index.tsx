import { useEffect } from 'react';
import { Overlay } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { betslipActions } from '@namespace/betslip/src/store';
import { useGeneralRoutes } from '@namespace/cms';
import { Loader } from '@namespace/common';
import { setSessionStorageValue } from '@namespace/helpers';
import { useLocation } from '@namespace/i18n';
import { useHistory, useSearchParams } from '@namespace/router';

import styles from './index.module.css';

type ParsedOutcome = {
  eventId: number;
  marketId: number;
  outcomeId: number;
  serviceId: number;
};

const parseOutcomes = (outcomes?: string | string[]): ParsedOutcome[] => {
  if (!outcomes) {
    return [];
  }

  const list = Array.isArray(outcomes) ? outcomes : [outcomes];

  return list.map((outcome) => {
    const params = outcome.split(',');
    return {
      eventId: Number(params[0]),
      marketId: Number(params[1]),
      outcomeId: Number(params[2]),
      serviceId: Number(params[3])
    };
  });
};

const { ADD_TO_STORE } = betslipActions;

export const AddMultiBetsFromExternal = () => {
  const { replace } = useHistory();
  const { preMatchSport } = useGeneralRoutes();
  const { outcomes } = useSearchParams();
  const { pathname } = useLocation();

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (pathname !== preMatchSport) {
          replace(preMatchSport);
        }
        if (outcomes) {
          const parsedBets = parseOutcomes(outcomes);
          await ADD_TO_STORE({ bets: parsedBets });
          logAction(LOG_ACTIONS.OPEN_SHARE_BET);
          setSessionStorageValue('ShareBetOutcomesCount', parsedBets?.length);
        }
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error(error);
      }
    };

    fetchData();
  }, [outcomes, pathname, preMatchSport, replace]);

  return (
    <div className={styles.wrapper}>
      <Overlay classNames={{ wrapperClass: styles.overlay }}>
        <Loader />
      </Overlay>
    </div>
  );
};
