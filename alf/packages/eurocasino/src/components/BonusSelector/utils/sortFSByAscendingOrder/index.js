export const sortFSByAscendingOrder = (bonuses) => {
  return bonuses.sort((a, b) => {
    const incomeMinA = parseFloat(a.incomeDepositMin);
    const incomeMinB = parseFloat(b.incomeDepositMin);
    const incomeMaxA = parseFloat(a.incomeDepositMax);
    const incomeMaxB = parseFloat(b.incomeDepositMax);

    if (incomeMinA !== incomeMinB) {
      return incomeMinA - incomeMinB;
    }

    return incomeMaxA - incomeMaxB;
  });
};
