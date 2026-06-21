import { isEmpty } from 'lodash-es';
import { useGeneralRoutes } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { usePromoById } from '@namespace/promotions/src/store';
import { useRouteParams } from '@namespace/router';
import { formatToMicrodata } from '../formatToMicrodata';

export const useGeneratePromoBreadCrumbsItems = () => {
  const { t, language } = useI18n();

  const { promotions, promotionsAll, tournamentsAll } = useGeneralRoutes();

  const { promoType, promoId } = useRouteParams(
    `${promotions}/:promoType/:promoId/`
  );
  const currentPromo = usePromoById(promoId);

  const promoTypeList = {
    tournaments: {
      label: t(`footer.breadcrumbs.tournaments`),
      path: '/'
    },
    promotions: {
      label: t(`footer.breadcrumbs.promotions`),
      path: '/'
    },
    tournament: {
      label: t(`footer.breadcrumbs.tournaments`),
      path: `${tournamentsAll}/`
    },
    promo: {
      label: t(`footer.breadcrumbs.promotions`),
      path: `${promotionsAll}/`
    }
  };

  let links = [
    { label: t('footer.breadcrumbs.home'), path: '/' },
    { ...promoTypeList[promoType as keyof typeof promoTypeList] }
  ];

  if (!isEmpty(currentPromo)) {
    links = [
      ...links,
      {
        label: t(currentPromo?.titleTranslationKey),
        path: '/'
      }
    ];
  }

  const microdataLinks = formatToMicrodata(links, language);

  return { links, microdataLinks };
};
