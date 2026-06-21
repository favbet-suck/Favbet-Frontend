import { useContext } from 'react';
import { AText, Box } from '@alf/uikit';
import { SiteSettingsContext } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { useGetImage } from '@namespace/themes';
import { useUserStore } from '@namespace/user/src/store';

import styles from './index.module.css';

const ItemContent = ({ item }) => {
  const counters = useUserStore('counters');
  const [settings] = useContext(SiteSettingsContext);
  const { menuTags = {} } = settings;
  const { t } = useI18n();
  const getImg = useGetImage();
  const { image, imageDark, title, subTitle, countable, counterName, tagId } =
    item;
  const { tagBackground, tagId: tagTitle } = menuTags[tagId] || {};
  const counter = counterName ? counters[counterName] : 0;

  return (
    <Box
      className={styles.item}
      direction="column"
      align="start"
      justify="start"
    >
      {countable && counter > 0 && (
        <Box className={styles.counter}>
          <AText
            color="section_navigation_counter_on_surface"
            breed="R"
            size="s"
          >
            {counter}
          </AText>
        </Box>
      )}
      <Box bottom="s">
        <img src={getImg(image, imageDark)} className={styles.image} alt="" />
        {tagTitle && (
          <Box className={styles.tag} style={{ background: tagBackground }}>
            <AText breed="BU" size="2xs" color="txt_color_4">
              {tagTitle}
            </AText>
          </Box>
        )}
      </Box>
      <Box direction="column" justify="start" align="start">
        <AText color="po_txt_color_1" breed="B" size="s">
          {t(title)}
        </AText>
        {subTitle && (
          <AText
            className={styles.subTitle}
            color="po_accent_color_1"
            breed="BU"
            size="xs"
          >
            {t(subTitle)}
          </AText>
        )}
      </Box>
    </Box>
  );
};

export default ItemContent;
