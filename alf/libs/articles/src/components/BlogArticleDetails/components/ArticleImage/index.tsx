import { useGetImage } from '@namespace/themes';
import { Image } from '../../../../types';

import styles from './index.module.css';

export const ArticleImage = ({
  slug,
  imageValue
}: {
  slug: string;
  imageValue: Image | null;
}) => {
  const getImg = useGetImage();

  if (!imageValue) {
    return null;
  }

  const { image, imageDark } = imageValue;

  return (
    <img src={getImg(image, imageDark)} alt={slug} className={styles.image} />
  );
};
