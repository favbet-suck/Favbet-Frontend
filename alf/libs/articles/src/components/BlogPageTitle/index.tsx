import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useHistory } from '@namespace/router';
import { useArticlesStore } from '../../store';

import styles from './index.module.css';

export const BlogPageTitle = () => {
  const { isDesktop } = useDeviceStore();
  const { goBack } = useHistory();
  const { t } = useI18n();
  const { isArticleDetailsPage } = useArticlesStore(['isArticleDetailsPage']);

  const onGoBackClickHandler = () => {
    if (!isDesktop || isArticleDetailsPage) {
      goBack();
    }
  };

  return (
    <Box className={styles.titleWrapper}>
      <Box
        className={clsx(
          styles.titleButton,
          isArticleDetailsPage && styles.titleButtonArticleDetails
        )}
        onClick={onGoBackClickHandler}
      >
        {!isDesktop || isArticleDetailsPage ? (
          <Icon
            data-role="blog-lobby-title-back-icon"
            name="icons/general/nav/back"
            color="txt_color_4"
            size="l"
          />
        ) : null}
        <AText
          size={isDesktop && !isArticleDetailsPage ? '4xl' : 'xl'}
          breed="B"
        >
          {t('blog.lobby.title')}
        </AText>
      </Box>
    </Box>
  );
};
