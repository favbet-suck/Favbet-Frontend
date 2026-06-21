import { propOr } from 'ramda';
import { useGetGameByLaunchGameId } from '@namespace/games/src/jackpotsStore/selectors/gameByLaunchGameId';
import { useI18n } from '@namespace/i18n';
import { JackpotWin } from '../../../types';
import { normalizeJackpotWinBonusDetails } from '../../normalizers';
import { useBonusesStore } from '../../store';

const selectJackpotsWinsBonuses = () => propOr([], 'jackpotsWinsBonuses');

export const useJackpotWinBonus = (bonusId: number) => {
  const jackpotsWinsBonuses = useBonusesStore<JackpotWin[]>(
    selectJackpotsWinsBonuses()
  );
  const { t, f } = useI18n();
  const bonusData = jackpotsWinsBonuses.find(
    ({ id }) => id === bonusId
  ) as JackpotWin;
  const { internalGameId } = bonusData || {};
  const { gameName, providerName } = useGetGameByLaunchGameId(
    internalGameId || ''
  );

  return normalizeJackpotWinBonusDetails({
    bonusData,
    t,
    f,
    gameName,
    providerName
  });
};
