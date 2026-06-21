type SplitBonusData = {
  isSplitBsBonus: true;
  translationKey: string;
  freeSpinsCount: string;
};

export const detectSplitBsBonus = (
  bonusName?: string | null
): SplitBonusData | null => {
  if (!bonusName) {
    return null;
  }

  try {
    const pwbpwsMatch = bonusName.match(/^(.+?)_pwbpws_fs(\d+)$/);

    if (!pwbpwsMatch || pwbpwsMatch.length < 3) {
      return null;
    }

    const [, translationKey, freeSpinsCount] = pwbpwsMatch;

    // Ensure we have valid values before processing
    if (!translationKey || !freeSpinsCount) {
      return null;
    }

    return {
      isSplitBsBonus: true,
      translationKey,
      freeSpinsCount
    };
  } catch {
    console.error('Error detecting split BS bonus:', { bonusName });

    return null;
  }
};
