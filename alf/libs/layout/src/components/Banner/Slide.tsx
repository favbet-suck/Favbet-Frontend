import { useGeneralRoutes } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { HTMLSnippet } from '@namespace/snippets';
import { SLIDER_ITEM_TYPES } from './constants';

import styles from './index.module.css';

type SlideImageType = {
  lang: string;
  imagePath: string;
  imagePathDark?: string;
};

type SlideType = {
  source: string;
  url?: string;
  link?: string;
  images?: SlideImageType[];
  defaultImageLink?: string;
  snippetId?: string;
};

const Slide = ({ slide }: { slide: SlideType }) => {
  const { home = '' } = useGeneralRoutes();
  const { language } = useI18n();

  const { source, url, link, images = [], defaultImageLink, snippetId } = slide;

  if (source === SLIDER_ITEM_TYPES.HTML_SNIPPET) {
    return <HTMLSnippet snippetId={snippetId || ''} />;
  }

  if (source === SLIDER_ITEM_TYPES.IMAGE) {
    const localizedImg: SlideImageType[] = images.filter(
      ({ lang }) => lang === language
    );
    const Component = url || link ? LocalizedLink : 'div';
    const imgPath: string =
      localizedImg[0]?.imagePath || defaultImageLink || '';
    const imgLink: string = url || link || '';

    return (
      <Component rel="noopener noreferrer" to={imgLink} className={styles.link}>
        <img
          alt="Promotion material"
          src={imgPath}
          key={imgLink || home}
          className={styles.slide}
        />
      </Component>
    );
  }

  return null;
};

export default Slide;
