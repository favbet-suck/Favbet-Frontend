import { ReactElement, useContext } from 'react';
import clsx from 'clsx';
import { isEmpty } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { SiteSettingsContext, useOtherSettings } from '@namespace/cms';
import type { SiteSettings } from '@namespace/cms/src/storeSettings';
import { useI18n } from '@namespace/i18n';
import { LIMIT_TYPES } from '@namespace/responsible-gambling';
import { useLimits } from '@namespace/responsible-gambling/src/hooks/useLimits';
import { useGetImage } from '@namespace/themes';
import { useUserStore } from '@namespace/user/src/store';
import type { ItemContentProps } from '../types';

import styles from './index.module.css';

const ItemContent = ({
  item,
  menuType,
  'data-role': dataRole
}: ItemContentProps): ReactElement => {
  const counters = useUserStore('counters');
  const [settings] = useContext<[SiteSettings]>(SiteSettingsContext);
  const { menuTags = {} } = settings;
  const { t } = useI18n();
  const getImg = useGetImage();
  const { image, imageDark, title, subTitle, countable, counterName, tagId } =
    item;
  const { tagBackground, tagId: tagTitle } = menuTags[tagId] || {};
  const { isShowSelfExcludedBlock = false } = useOtherSettings();
  const [selfExclusion, , , isLoaded] = useLimits(LIMIT_TYPES.SELF_EXCLUSION);
  const isSelfExcludedUser =
    isShowSelfExcludedBlock && isLoaded && !isEmpty(selfExclusion);
  // FYI: if need to show bonuses from BS use counterName: "accountingAndOtherBonusesCount" in siteSettings
  const counter = !isSelfExcludedUser && counters[counterName];

  return (
    <Box
      data-role={dataRole}
      className={styles.item}
      direction="column"
      align="center"
      justify="center"
      gap={title ? 's' : undefined}
    >
      {countable && counter > 0 && (
        <Box data-role={`${dataRole}-counter`} className={styles.counter}>
          <AText
            data-role={`${dataRole}-counter-number`}
            color="po_counter_txt_1"
            breed="BU"
            size="xs"
          >
            {counter}
          </AText>
        </Box>
      )}
      <Box>
        <img
          data-role={`${dataRole}-image`}
          src={getImg(image, imageDark)}
          alt=""
        />
        {tagTitle && (
          <Box className={styles.tag} style={{ background: tagBackground }}>
            <AText
              data-role={`${dataRole}-tag`}
              breed="BU"
              size="2xs"
              color="txt_color_4"
            >
              {tagTitle}
            </AText>
          </Box>
        )}
      </Box>
      <Box direction="row" justify="center" align="center">
        <AText
          data-role={`${dataRole}-title`}
          className={clsx(styles.title, styles[`title-${menuType}`])}
          color="po_menutxt_color_1"
          breed="B"
          align="center"
        >
          {t(title)}
        </AText>
        {subTitle && (
          <AText
            data-role={`${dataRole}-subtitle`}
            className={styles.subTitle}
            color="po_accent_color_1"
            breed="BU"
            size="m"
          >
            {t(subTitle)}
          </AText>
        )}
      </Box>
    </Box>
  );
};

export default ItemContent;
