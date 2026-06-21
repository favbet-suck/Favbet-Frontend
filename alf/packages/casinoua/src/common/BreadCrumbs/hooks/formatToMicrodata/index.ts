import { BreadCrumbLink } from '../../types';

type MicroDataLink = {
  path?: string;
  label: string;
};

export const formatToMicrodata = (
  links: BreadCrumbLink[],
  language: string
) => {
  const { origin } = window.location;
  const currentLanguage = language === 'uk' ? '' : `/${language}`;

  const formattedLinks: MicroDataLink[] = links.map((link) => ({
    ...link,
    path: `${origin}${currentLanguage}${link.path}`
  }));

  const lastIndex = formattedLinks.length - 1;
  delete formattedLinks[lastIndex].path;

  return formattedLinks;
};
