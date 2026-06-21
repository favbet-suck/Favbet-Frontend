type FreeSpinBonusRange = {
  incomeDepositMin?: string | null;
  incomeDepositMax?: string | null;
};

export const sortFSByAscendingOrder = <T extends FreeSpinBonusRange>(
  bonuses: T[]
) => {
  return bonuses.sort((a, b) => {
    const incomeMinA = Number.parseFloat(a.incomeDepositMin ?? '0');
    const incomeMinB = Number.parseFloat(b.incomeDepositMin ?? '0');
    const incomeMaxA = Number.parseFloat(a.incomeDepositMax ?? '0');
    const incomeMaxB = Number.parseFloat(b.incomeDepositMax ?? '0');

    if (incomeMinA !== incomeMinB) {
      return incomeMinA - incomeMinB;
    }

    return incomeMaxA - incomeMaxB;
  });
};
