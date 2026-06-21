import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { useHead } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { ErrorPage } from '../../components/Page/ErrorPage';

const Page404 = () => {
  const { t } = useI18n();
  const { home } = useGeneralRoutes();
  const { page404Config } = useOtherSettings();
  const page404Type = page404Config?.global;

  useHead({
    meta: [{ name: 'prerender-status-code', content: '404' }]
  });

  return (
    <ErrorPage
      errorCode="404"
      image={page404Type?.images}
      text={t(page404Type?.text) || t('404page.pageNotFound')}
      link={page404Type?.buttonLink || home}
      buttonText={t(page404Type?.buttonText) || t('404page.home')}
    />
  );
};

export default Page404;
