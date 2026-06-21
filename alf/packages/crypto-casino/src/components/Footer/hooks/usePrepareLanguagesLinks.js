import { useContext } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { SiteSettingsContext } from '@namespace/cms';
import { useLocation } from '@namespace/i18n';
import { LanguageLink } from '../components/LanguageLink';

export const usePrepareLanguagesLinks = () => {
  const { pathname } = useLocation();

  const [settings] = useContext(SiteSettingsContext);

  const { siteConfig = {}, otherSettings = {} } = settings;
  const { hiddenLanguageInUrl } = otherSettings;
  const { languages = [] } = siteConfig;

  const links = {
    id: uuidv4(),
    link: '',
    title: 'footer.navigation.languages',
    isCollapsible: false,
    items: []
  };

  links.items = languages.map((lang) => {
    const link = `${lang === hiddenLanguageInUrl ? '' : `/${lang}`}${pathname}`;

    return {
      id: uuidv4(),
      Component: <LanguageLink key={lang} lang={lang} href={link} />
    };
  });

  return links;
};
