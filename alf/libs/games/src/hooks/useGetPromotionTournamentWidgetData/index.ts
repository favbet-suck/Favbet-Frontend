import { useEffect } from 'react';
import { useGetPlatform } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { promotionsActions } from '@namespace/promotions/src/store';
import { useIsAddictedUser } from '@namespace/user/src/store';

type WidgetCommonType = {
  type: string;
  tournamentId?: string;
};

export const useGetPromotionTournamentWidgetData = (
  widgetsList: WidgetCommonType[] | undefined = [],
  widgetEnabledinOtherSettings: boolean = false
) => {
  const isAddictedUser = useIsAddictedUser();
  const platform = useGetPlatform();
  const { language } = useI18n();

  const { FETCH_PROMOTIONS, RESET_TOURNAMENTS_SERVICE_INFO } =
    promotionsActions;

  const isTournamentIdExists = widgetsList.some(
    (widget) => widget.type === 'tournament' && widget.tournamentId
  );
  const tournamentIds = widgetsList.flatMap((widget) =>
    widget.type === 'tournament' && widget.tournamentId
      ? [widget.tournamentId]
      : []
  );

  useEffect(() => {
    if (
      !isAddictedUser &&
      isTournamentIdExists &&
      (isTournamentIdExists || widgetEnabledinOtherSettings)
    ) {
      FETCH_PROMOTIONS({ platform, language, promoIds: tournamentIds });
    }

    return () => {
      RESET_TOURNAMENTS_SERVICE_INFO();
    };
  }, [isAddictedUser, widgetEnabledinOtherSettings, isTournamentIdExists]);
};
