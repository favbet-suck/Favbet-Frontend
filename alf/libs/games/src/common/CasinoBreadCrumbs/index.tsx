import React, { useMemo } from 'react';
import { AText, Box, Link } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { useGetLobbyPageUrl } from '../../hooks';
import {
  getFirstLvlLobbyLabelBasedOnCasinoType,
  getSecondLvlLobbyLabel
} from './helpers';
import { CasinoBreadCrumbsProps, CustomCrumb } from './types';

import styles from './index.module.css';

export const CasinoBreadCrumbs: React.FC<CasinoBreadCrumbsProps> = ({
  casinoType,
  customCrumbs
}) => {
  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
  const { customCasinoBreadCrumbsRoute } = useOtherSettings();
  const { t, language } = useI18n();
  const pagePath =
    casinoType === 'casino' && customCasinoBreadCrumbsRoute
      ? `${customCasinoBreadCrumbsRoute}${language === 'uk' ? '*withoutLang' : ''}`
      : lobbyPageUrl;
  const { casinoBreadCrumbs } = useOtherSettings();
  const breadCrumbItems = useMemo<CustomCrumb[]>(() => {
    if (!casinoBreadCrumbs?.showBreadCrumbs) {
      return [];
    }

    const items: CustomCrumb[] = [
      {
        label: getFirstLvlLobbyLabelBasedOnCasinoType(
          casinoType,
          !!casinoBreadCrumbs?.withLabelsRandomizer
        ),
        path: pagePath
      }
    ];

    if (
      casinoType === 'casino' &&
      casinoBreadCrumbs?.casinoLobbySecondLevelCategoryId
    ) {
      items.push({
        label: getSecondLvlLobbyLabel(!!casinoBreadCrumbs.withLabelsRandomizer),
        ...(customCrumbs?.length
          ? {
              path: `${lobbyPageUrl}/${casinoBreadCrumbs.casinoLobbySecondLevelCategoryId}`
            }
          : {})
      });
    }

    return [...items, ...(customCrumbs ?? [])];
  }, [casinoBreadCrumbs, casinoType, pagePath, lobbyPageUrl, customCrumbs]);

  const breadCrumbs = breadCrumbItems.map(({ label, path }) =>
    path ? (
      <Link
        Component={LocalizedLink}
        to={path}
        key={label + path}
        breed="R"
        size="m"
        color="line_txt_3"
      >
        {t(label)}
      </Link>
    ) : (
      <AText key={label + path} breed="R" size="m" color="line_infotxt_5">
        {t(label)}
      </AText>
    )
  );

  return <Box className={styles.navigationBreadCrumbs}>{breadCrumbs}</Box>;
};
