import { isEmpty, random, sample, uniqueId } from 'lodash-es';
import { CurrencyCodesType } from '@namespace/helpers';
import type { INormalizedGame } from '../../../../../types';

const generateAmount = (
  min: number,
  max: number,
  shouldRound = false
): number => {
  const randomAmount = random(min, max, true);

  if (shouldRound) {
    const roundedValue = Math.round(randomAmount * 10) / 10;
    return Number(roundedValue.toFixed(2));
  }

  return Number(randomAmount.toFixed(2));
};

const generateTiersAmount = (
  minAmount: number | string,
  maxAmount: number | string,
  shouldRound = false
) => {
  const min = parseFloat(String(minAmount));
  const max = parseFloat(String(maxAmount));

  const range = max - min;

  const dynamicTiers = [
    { min, max: min + range * 0.2, weight: 80 },
    { min: min + range * 0.2, max: min + range * 0.6, weight: 15 },
    { min: min + range * 0.6, max: min + range * 0.85, weight: 4.5 },
    { min: min + range * 0.85, max, weight: 0.5 }
  ];

  const expanded = dynamicTiers.flatMap((tier) => {
    const weight = Math.round(tier.weight * 10);
    return Array(weight).fill(tier);
  });

  const selectedTier = sample(expanded)!;

  return generateAmount(selectedTier.min, selectedTier.max, shouldRound);
};

const generateUserId = () => {
  const randomDigits = random(10, 99);
  return `33***${randomDigits}`;
};

const calculatePreviousBetAmount = (
  amount: number | string,
  multiplier: number | string
) => {
  const result = parseFloat(String(amount)) / parseFloat(String(multiplier));
  return parseFloat(result.toFixed(2));
};

const filterValidGames = (gamesList: INormalizedGame[]) => {
  if (!Array.isArray(gamesList)) {
    return [];
  }

  return gamesList.filter(
    // @ts-expect-error todo: fix types
    (game) => game?.providerId && (game?.launchId || game?.launchGameId)
  );
};

const selectRandomGame = (gamesList: INormalizedGame[]) => {
  const validGames = filterValidGames(gamesList);

  if (isEmpty(validGames)) {
    return {
      internalGameId: null,
      providerId: null
    };
  }

  const selectedGame = sample(validGames)!;

  return {
    // @ts-expect-error todo: fix types
    internalGameId: selectedGame?.launchGameId || selectedGame?.launchId,
    providerId: selectedGame.providerId
  };
};

export type WinConfig = {
  minAmount: number;
  maxAmount: number;
  currency: CurrencyCodesType;
  isTiersEnabled: boolean;
  minMultiplier: number;
  maxMultiplier: number;
};

export const generateFakeWin = (
  gamesList: INormalizedGame[] = [],
  config: WinConfig,
  shouldCountMultiplier = false
) => {
  const {
    minAmount,
    maxAmount,
    currency,
    isTiersEnabled,
    minMultiplier,
    maxMultiplier
  } = config || {};

  const amount: number = isTiersEnabled
    ? generateTiersAmount(minAmount, maxAmount)
    : generateAmount(minAmount, maxAmount);

  const baseWin = {
    currency,
    userId: generateUserId(),
    key: uniqueId('item_'),
    amount,
    ...selectRandomGame(gamesList)
  };

  if (shouldCountMultiplier) {
    const multiplier = isTiersEnabled
      ? generateTiersAmount(minMultiplier, maxMultiplier, true)
      : generateAmount(minMultiplier, maxMultiplier, true);

    const previousBetAmount = calculatePreviousBetAmount(amount, multiplier);

    return {
      ...baseWin,
      multiplier,
      previousBetAmount
    };
  }

  return baseWin;
};
