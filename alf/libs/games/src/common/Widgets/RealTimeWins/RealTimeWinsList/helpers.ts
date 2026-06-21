export const getRealTimeWinCardWidth = () => {
  const rootStyles = getComputedStyle(document.documentElement);
  const cardWidth = parseFloat(rootStyles.getPropertyValue('--card-width'));
  const cardGap = parseFloat(rootStyles.getPropertyValue('--card-gap'));
  return cardWidth + cardGap;
};
