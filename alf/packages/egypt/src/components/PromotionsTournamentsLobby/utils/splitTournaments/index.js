export const splitTournaments = (activePromotions) => {
  const currentDate = new Date();
  const inProgress = [];
  const upcoming = [];

  activePromotions.forEach((promo) => {
    const promoStartDate = new Date(promo.periodStart);

    if (promoStartDate > currentDate) {
      upcoming.push(promo);
    } else {
      inProgress.push(promo);
    }
  });

  return { inProgressTournaments: inProgress, upcomingTournaments: upcoming };
};
