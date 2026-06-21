import { useEffect, useMemo, useState } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { LOG_ACTIONS, logAction, useLogAmplitude } from '@namespace/analytics';
import { COMPONENTS_TYPES, useGeneralRoutes } from '@namespace/cms';
import { getBatchConfigFromCMS } from '@namespace/cms/src/api/getBatchConfigFromCMS';
import { useMatchPath } from '@namespace/router';
import { useLoadTopEvents } from '@namespace/sports/src/components/TopEventsMenu2/hooks/useLoadTopEvents';
import { useEventLink } from '@namespace/sports/src/hooks/useEventLink';
import { useSportsbookStore } from '@namespace/sports/src/store';
import type { ParsedTopEvent } from '@namespace/sports/src/store/types';
import { DropdownCollapsibleContainer } from '../../../../../../../../../../common/DropdownCollapsibleContainer';
import { DropDownToggleButton } from '../../../../../../../../../../common/DropDownToggleButton';
import { MenuItem } from '../../../../../../../../../../common/MenuItem';
import { type CustomMenuItemComponentProps } from '../../../../../../../../../../types';
import { type SportMenuItem } from '../../hooks/useGetSportsCategoriesItems';
import { Counter } from '../Counter';
import { CategoryItem } from '../SportItem/components/SportCategories/components/CategoryItem';

import styles from './index.module.css';

type PresetsConfig = Record<string, string | number | boolean>;

// TODO: this is the piece of shit that should be removed
// baciacally it is a hot fix for getting presets config from cms.
// Previously we where getting actual presets config as a component type with TopEventsMenu2.
// The problem is in Expiration field in presets that checks that tournament is not expired.
// Currently none of services doesn't give us that information.
// We tried to get it from tournaments service but they can give us tournamens only for single sport.
// So we decided to get presets config from cms and check if tournament is not expired in our own way from cms.
// We will create task for CMS team to add expiration field to the presets request and remove this one.
const getPresetsConfigFromCms = async () => {
  const presetsRoute = '/top-events-preset';

  try {
    const config = await getBatchConfigFromCMS({
      route: presetsRoute,
      options: {}
    });

    const presets = Object.values<{ config: PresetsConfig }>(
      config[presetsRoute].desktop.components
    ).find(
      (component) =>
        // @ts-expect-error TODO: fix this
        component.type === COMPONENTS_TYPES.SPORTS_BOOK_TOP_EVENTS_MENU_2
    )?.config;

    return presets;
  } catch (error) {
    console.log(error);
    return undefined;
  }
};

const getIsSingleEvent = (preset: ParsedTopEvent) =>
  preset.events.length === 1 && !preset.tournaments.length;

const getPresetEventsCount = (preset: ParsedTopEvent) =>
  getIsSingleEvent(preset) ? 1 : preset.tournaments.length;

const TopEventItem = ({
  preset,
  onClick
}: {
  preset: ParsedTopEvent;
  onClick: () => void;
}) => {
  const { topEvents: topEventsRoute, preMatchEvent } = useGeneralRoutes();
  const { topEventCategory } = useMatchPath([
    `${topEventsRoute}/:topEventCategory`
  ]);
  const { eventIdParam } = useMatchPath([
    `${preMatchEvent}/:sportSlug/:eventIdParam`
  ]);

  const eventId = preset.events[0]?.eventId;
  const eventLink = useEventLink({
    eventId,
    isTopEvents: true,
    event: preset.events[0]
  });

  const isSingleTopEvent = getIsSingleEvent(preset);

  return (
    <CategoryItem
      categoryName={preset.translation}
      eventCount={getPresetEventsCount(preset)}
      link={
        isSingleTopEvent ? eventLink : `${topEventsRoute}/${preset.presetId}`
      }
      icon={preset.icon}
      isHighlighted={
        isSingleTopEvent
          ? eventId === Number(eventIdParam)
          : topEventCategory === preset.presetId
      }
      onClick={onClick}
      categoryNameClassName={styles.categoryName}
    />
  );
};

export const TopEvents = ({
  item,
  isMenuCollapsed,
  classNames,
  onClick
}: CustomMenuItemComponentProps<SportMenuItem>) => {
  const logAmplitude = useLogAmplitude();
  const [presetsConfig, setPresetsConfig] = useState<
    PresetsConfig | undefined
  >();
  const { topEvents } = useSportsbookStore(['topEvents']);

  const { parsedPresets } = useLoadTopEvents({ config: presetsConfig });

  const countOfEvents = useMemo(
    () =>
      parsedPresets.reduce(
        (acc, preset) => acc + getPresetEventsCount(preset),
        0
      ),
    [parsedPresets]
  );

  const [isCategoriesExpanded, setIsCategoriesExpanded] = useState(false);

  const onTopEventClick = (preset: ParsedTopEvent) => {
    logAction(LOG_ACTIONS.TOP_EVENTS, {
      ItemId: preset.presetName,
      ItemName: preset.translation
    });
    logAmplitude({
      actionName: LOG_ACTIONS.SPORTS_BOOK_TOP_EVENT_OPEN,
      attributes: {
        title: preset.translation,
        top_id: preset.presetName
      }
    });
  };

  const getPresetsConfig = async () => {
    const config = await getPresetsConfigFromCms();

    setPresetsConfig(config);
  };

  useEffect(() => {
    if (topEvents.length > 0) {
      getPresetsConfig();
    }
  }, [topEvents]);

  return (
    <Box direction="column">
      <MenuItem
        isMenuCollapsed={isMenuCollapsed}
        classNames={classNames?.item}
        onClick={(_item, e) => {
          onClick?.(item, e);

          if (parsedPresets.length > 0) {
            setIsCategoriesExpanded(!isCategoriesExpanded);
          }
        }}
        item={{
          ...item,
          rightContent: isCategoriesExpanded ? (
            <DropDownToggleButton
              isOpen={isCategoriesExpanded}
              className={styles.toggleButton}
              onDropDownToggleClick={(e) => {
                e.preventDefault();
                setIsCategoriesExpanded(!isCategoriesExpanded);
              }}
            />
          ) : (
            <Counter eventCount={countOfEvents} />
          )
        }}
      />

      {!isMenuCollapsed && (
        <DropdownCollapsibleContainer
          className={clsx(styles.categoriesWrapper, {
            [styles.expanded]: isCategoriesExpanded
          })}
          isOpen={isCategoriesExpanded && parsedPresets.length > 0}
        >
          {parsedPresets.map((preset) => (
            <TopEventItem
              key={preset.presetId}
              preset={preset}
              onClick={() => onTopEventClick(preset)}
            />
          ))}
        </DropdownCollapsibleContainer>
      )}
    </Box>
  );
};
