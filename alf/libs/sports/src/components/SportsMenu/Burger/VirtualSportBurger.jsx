import { Fragment, memo, useCallback, useMemo } from 'react';
import { AText, Box } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import {
  CoreList,
  SportList,
  UserSettingsBurger,
  useUserSettings
} from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import {
  useGetVirtualSportsFeedName,
  useLoadVirtualSportsData,
  useVirtualSportsStore
} from '@namespace/virtual-sports';
import { SPORT_ICONS } from '../../../constants';

import styles from './index.module.css';

const VirtualSportBurger = ({ config = {}, onClick }) => {
  const { subMenu = [], countable } = config;
  const { t } = useI18n();
  const { virtualSportsOneSport, virtualSportsFrame } = useGeneralRoutes();
  const { feed } = useVirtualSportsStore(['feed']);
  const { games: feedGames, providers: feedProviders } = feed;
  const virtualSportsFeedName = useGetVirtualSportsFeedName();

  useLoadVirtualSportsData({ feedName: virtualSportsFeedName });

  const subMenuItems = useMemo(
    () =>
      subMenu.map(({ id, link, title }) => ({
        id,
        link,
        title: t(title)
      })),
    [subMenu, t]
  );

  const getMenuItem = useCallback(
    ({ categoryId, categoryName, tournaments, link }) => ({
      id: categoryId,
      icon: SPORT_ICONS[categoryId] || SPORT_ICONS.DEFAULT,
      link,
      title: categoryName,
      count: countable ? tournaments.length : undefined
    }),
    [countable]
  );

  const itemsByProvider = useMemo(() => {
    return feedProviders.ids.reduce((acc, providerId) => {
      const items = feedProviders.data?.[providerId].games.map((gameId) => {
        const game = feedGames.data?.[gameId];

        return getMenuItem({
          categoryId: game.gameId,
          tournaments: game.tournaments,
          link: `${game.isFrame ? virtualSportsFrame : virtualSportsOneSport}/${
            game.providerId
          }/${game.gameId}`,
          categoryName: game.gameName
        });
      });
      return { ...acc, [providerId]: items };
    }, {});
  }, [feedProviders, feedGames, getMenuItem]);

  const { showTimeZoneSelector, showSettings } = useUserSettings();

  return (
    <div className={styles.ItemsWrapper}>
      <Box bottom="s" direction="column">
        <UserSettingsBurger
          showTimeZoneSelector={showTimeZoneSelector}
          showLineSettings={false}
          showSettings={showSettings}
        />
      </Box>
      <CoreList
        items={subMenuItems}
        classNames={{
          listItemClass: styles.listItem
        }}
        onClick={onClick}
      />
      {feedProviders?.ids?.map((provider) => {
        return (
          <Fragment key={provider}>
            {itemsByProvider[provider] &&
              !!itemsByProvider[provider].length && (
                <Box top="xs" bottom="xs">
                  <AText
                    breed="BU"
                    size="xl"
                    color="sm_txt_color_3"
                    className={styles.sportItemTitle}
                  >
                    {t(`burgerMenu.virtuals.submenu.${provider}`)}
                  </AText>
                </Box>
              )}
            <SportList
              items={itemsByProvider[provider]}
              isPartialLinkMatch={true}
              onClick={onClick}
            />
          </Fragment>
        );
      })}
    </div>
  );
};

export default memo(VirtualSportBurger);
