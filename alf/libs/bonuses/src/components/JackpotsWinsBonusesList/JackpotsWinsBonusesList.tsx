import { useCallback, useEffect, useMemo } from 'react';
import { uniq } from 'lodash-es';
import { Box, SkeletTable } from '@alf/uikit';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { useGetInHouseJackpotSettings, useOtherSettings } from '@namespace/cms';
import { BonusHunterWrapper, SelfExcludedWrapper } from '@namespace/common';
import { useLoadInHouseJackpotWinnersInfo } from '@namespace/games/src/hooks/useLoadInHouseJackpotWinnersInfo';
import { scrollTo } from '@namespace/helpers';
import { DATE_FORMATS_TYPES, useI18n } from '@namespace/i18n';
import { useUserStore } from '@namespace/user/src/store';
import { PersonalOfficeWrapper } from '../../../../account';
import { EmptyBonusList } from '../../common/EmptyBonusList';
import { JackpotWinBonusCard } from '../../common/JackpotWinBonusCard';
import {
  ACCOUNTING_BONUS_TYPES,
  BONUS_SYSTEM_BONUS_TYPE,
  OTHER_BONUS_TYPES
} from '../../constants';
import { useGetBonusesCounters } from '../../hooks/useGetBonusesCounters';
import { useJackpotsBonusesFetchCallback } from '../../hooks/useJackpotsBonusesFetchCallback';
import { useBonusesStore } from '../../store';

import styles from './index.module.css';

const JackpotsWinsBonusesList = () => {
  const { t, f } = useI18n();
  const { isFetching, loadJackpotsWins } = useJackpotsBonusesFetchCallback();
  const jackpotsWinsBonuses = useBonusesStore('jackpotsWinsBonuses');
  const logAmplitude = useLogAmplitude();
  const registrationDate = useUserStore('registrationDate');
  const formattedRegistrationDate = f
    .getDateTime({ date: registrationDate?.replace('Z', '') }) // time on UTC-0
    .toFormat(DATE_FORMATS_TYPES.API_WITH_TIME);
  const jackpotWinsLaunchGamesIds = useMemo(
    () =>
      uniq(jackpotsWinsBonuses.map((jackpotWin) => jackpotWin.internalGameId)),
    [jackpotsWinsBonuses]
  );

  useLoadInHouseJackpotWinnersInfo(jackpotWinsLaunchGamesIds);

  const { isJackpotBonusTabEnabled } = useGetInHouseJackpotSettings();
  const { isPreWagerBonusesEnabled = false } = useOtherSettings();

  const fetchCounters = useGetBonusesCounters([
    ACCOUNTING_BONUS_TYPES.ALL,
    ACCOUNTING_BONUS_TYPES.FREE_SPIN,
    ACCOUNTING_BONUS_TYPES.REAL_MONEY,
    ...(isPreWagerBonusesEnabled ? [BONUS_SYSTEM_BONUS_TYPE] : []),
    ...(isJackpotBonusTabEnabled ? [OTHER_BONUS_TYPES.JACKPOT_WINS] : [])
  ]);

  const onAfterAccept = useCallback(async () => {
    await loadJackpotsWins();

    fetchCounters();
    scrollTo({ behavior: 'smooth' });
  }, [fetchCounters, loadJackpotsWins]);

  useEffect(() => {
    logAmplitude({
      actionName: LOG_ACTIONS.BONUSES_OPEN,
      attributes: {
        bonus_tab: 'jackpots',
        registration_date: formattedRegistrationDate
      }
    });
    loadJackpotsWins();
  }, []);

  if (isFetching) {
    return (
      <SkeletTable
        classNames={{
          classNameItem: styles.skeletHeight,
          classNameWrapper: styles.skeletWrapper
        }}
      />
    );
  }

  return (
    <Box
      component={PersonalOfficeWrapper}
      direction="column"
      data-role="jackpot-wins-bonuses-list-wrapper"
    >
      {!jackpotsWinsBonuses.length && (
        <EmptyBonusList title={t('account.bonusCard.jackpotWins.emptyList')} />
      )}
      {jackpotsWinsBonuses.length > 0 &&
        jackpotsWinsBonuses.map(({ id }) => (
          <JackpotWinBonusCard bonusId={id} key={id} onAccept={onAfterAccept} />
        ))}
    </Box>
  );
};

const WrappedJackpotBonusesList = () => (
  <SelfExcludedWrapper>
    <BonusHunterWrapper>
      <JackpotsWinsBonusesList />
    </BonusHunterWrapper>
  </SelfExcludedWrapper>
);

export default WrappedJackpotBonusesList;
