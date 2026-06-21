import { type ComponentType, useCallback, useEffect, useState } from 'react';
import clsx from 'clsx';
import { Box, Button, SkeletTable } from '@alf/uikit';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { BonusHunterWrapper, SelfExcludedWrapper } from '@namespace/common';
import {
  getSessionStorageValue,
  SESSION_STORAGE_KEYS
} from '@namespace/helpers';
import { DATE_FORMATS_TYPES, useI18n } from '@namespace/i18n';
import { useUserStore } from '@namespace/user/src/store';
import { PersonalOfficeWrapper } from '../../../../account';
import { BonusCardByType } from '../../common/BonusCardByType';
import { BonusesFilter } from '../../common/BonusesFilter';
import { EmptyBonusList } from '../../common/EmptyBonusList';
import { BFF_BONUS_SECTIONS } from '../../constants';
import { useBffBonusesHistoryFetchCallbacks } from '../../hooks/useBffBonusesHistoryFetchCallbacks';
import { useBonusesStore } from '../../store';

import styles from './index.module.css';

const EmptyState = ({
  CustomEmptyState,
  isAllFiltersSelected,
  onRefreshClick
}: {
  CustomEmptyState?: ComponentType;
  isAllFiltersSelected: boolean;
  onRefreshClick?: (() => void) | null;
}) => {
  const { t } = useI18n();
  if (!isAllFiltersSelected) {
    return (
      <EmptyBonusList
        isEmptyByFilter={true}
        title={t('web.personaloffice.bonuses.filter.empty')}
      />
    );
  }

  if (onRefreshClick) {
    return (
      <EmptyBonusList
        isEmptyByFilter={true}
        title={t('web.personaloffice.bonuses.title.unsuccessresponce')}
        onRefreshClick={onRefreshClick}
      />
    );
  }

  return CustomEmptyState ? (
    <CustomEmptyState />
  ) : (
    <EmptyBonusList
      title={t('web.personaloffice.bonuses.title.emptylisthistory')}
    />
  );
};

interface ButtonConfig {
  showMoreButton?: Record<string, unknown>;
  bonusHistoryButton?: Record<string, unknown>;
}

interface AllTypesBonusesHistoryListProps {
  className?: string;
  contentClassName?: string;
  CustomEmptyState?: ComponentType;
  CustomSkeleton?: ComponentType;
  buttonsConfig?: ButtonConfig;
}

const AllTypesBonusesHistoryListCommon = ({
  className,
  contentClassName,
  CustomEmptyState,
  CustomSkeleton,
  buttonsConfig = {
    showMoreButton: {}
  }
}: AllTypesBonusesHistoryListProps) => {
  const { t, f } = useI18n();
  const { isFiltersOnBonusesEnabled = true } = useOtherSettings();
  const [filters, setFilters] = useState<{
    bonusTypes: string[];
    bonusStatuses: string[];
  } | null>(null);
  const isAllFiltersSelected =
    (filters &&
      filters?.bonusTypes.length > 1 &&
      filters?.bonusStatuses.length > 1) ||
    filters === null;
  const logAmplitude = useLogAmplitude();
  const bffBonusesHistory = useBonusesStore('bffBonusesHistory');
  const { ids: bonusesIds, isNextPageExist } =
    bffBonusesHistory.sections[BFF_BONUS_SECTIONS.ALL];
  const {
    loadBonusesHistoryList,
    loadMoreBonusesHistoryList,
    isFetchingBonuses,
    isFetchingMoreBonuses,
    isShowRefreshPage
  } = useBffBonusesHistoryFetchCallbacks({
    bonusSection: BFF_BONUS_SECTIONS.ALL,
    filters: isFiltersOnBonusesEnabled ? filters : null
  });
  const registrationDate = useUserStore('registrationDate');
  const { promosBonusesActive } = useGeneralRoutes();
  const prevPathname = getSessionStorageValue(
    SESSION_STORAGE_KEYS.PREV_PATHNAME,
    ''
  );

  const onRefreshClick = useCallback(() => {
    loadBonusesHistoryList();
  }, [loadBonusesHistoryList]);

  useEffect(() => {
    logAmplitude({
      actionName: LOG_ACTIONS.BONUSES_OPEN,
      attributes: {
        bonus_tab: 'bonuses',
        registration_date: f
          .getDateTime({ date: registrationDate?.replace('Z', '') }) // time on UTC-0
          .toFormat(DATE_FORMATS_TYPES.API_WITH_TIME),
        history: true,
        entry_point:
          prevPathname === `${promosBonusesActive}/`
            ? 'promotions_bonuses_active'
            : 'profile'
      }
    });
  }, []);

  useEffect(() => {
    if (isFiltersOnBonusesEnabled && filters) {
      loadBonusesHistoryList();
    } else if (!isFiltersOnBonusesEnabled) {
      loadBonusesHistoryList();
    }
  }, [filters, isFiltersOnBonusesEnabled]);

  const skeleton = CustomSkeleton ? (
    <CustomSkeleton />
  ) : (
    <SkeletTable
      classNames={{
        classNameItem: styles.skeletHeight,
        classNameWrapper: clsx([styles.skeletWrapper, className])
      }}
    />
  );

  return (
    <Box component={PersonalOfficeWrapper} direction="column">
      {isFiltersOnBonusesEnabled && (
        <BonusesFilter isHistoryFilter={true} onFilterSet={setFilters} />
      )}
      {isFetchingBonuses ? (
        skeleton
      ) : (
        <>
          {!bonusesIds.length && (
            <EmptyState
              CustomEmptyState={CustomEmptyState}
              isAllFiltersSelected={
                isFiltersOnBonusesEnabled ? isAllFiltersSelected : true
              }
              onRefreshClick={isShowRefreshPage ? onRefreshClick : null}
            />
          )}
          {bonusesIds.length > 0 && (
            <>
              <Box className={contentClassName} direction="column">
                {bonusesIds.map((bonusId) => (
                  <BonusCardByType key={bonusId} bonusId={bonusId} />
                ))}
              </Box>
              {isNextPageExist && (
                <Button
                  size="m"
                  actionType="color3"
                  intent="quaternary"
                  onClick={loadMoreBonusesHistoryList}
                  className={styles.showMoreButton}
                  processing={isFetchingMoreBonuses}
                  data-role="show-more-button"
                  {...buttonsConfig?.showMoreButton}
                >
                  {t('web.personaloffice.bonuses.button.showmore')}
                </Button>
              )}
            </>
          )}
        </>
      )}
    </Box>
  );
};

interface AllTypesBonusesListProps {
  className?: string;
  contentClassName?: string;
  CustomEmptyState?: ComponentType;
  CustomSkeleton?: ComponentType;
  buttonsConfig?: ButtonConfig;
}

const AllTypesBonusesHistoryList = ({
  className,
  contentClassName,
  CustomEmptyState,
  CustomSkeleton,
  buttonsConfig
}: AllTypesBonusesListProps) => (
  <SelfExcludedWrapper>
    <BonusHunterWrapper>
      <AllTypesBonusesHistoryListCommon
        className={className}
        contentClassName={contentClassName}
        CustomEmptyState={CustomEmptyState}
        CustomSkeleton={CustomSkeleton}
        buttonsConfig={buttonsConfig}
      />
    </BonusHunterWrapper>
  </SelfExcludedWrapper>
);

export default AllTypesBonusesHistoryList;
