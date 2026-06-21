import { useGeneralRoutes } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { formatToMicrodata } from '../formatToMicrodata';

export const useGenerateHallOfFameBreadCrumbsItems = () => {
  const { t, language } = useI18n();

  const { hallOfFame } = useGeneralRoutes();

  const links = [
    { label: t('footer.breadcrumbs.home'), path: '/' },
    {
      label: t(`footer.breadcrumbs.hallOfFame`),
      path: `${hallOfFame}/`
    }
  ];

  const microdataLinks = formatToMicrodata(links, language);

  return { links, microdataLinks };
};
