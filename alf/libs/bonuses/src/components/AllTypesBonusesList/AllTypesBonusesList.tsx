import {
  ComponentType,
  useCallback,
  useEffect,
  useMemo,
  useState
} from 'react';
import clsx from 'clsx';
import { Box, Button, SkeletTable } from '@alf/uikit';
import { PersonalOfficeWrapper } from '@namespace/account';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import {
  useGeneralRoutes,
  useGetInHouseJackpotSettings,
  useOtherSettings
} from '@namespace/cms';
import { BonusHunterWrapper, SelfExcludedWrapper } from '@namespace/common';
import { scrollTo, useTimeout } from '@namespace/helpers';
import {
  DATE_FORMATS_TYPES,
  LocalizedLink,
  useI18n,
  useLocation
} from '@namespace/i18n';
import { userActions, useUserStore } from '@namespace/user/src/store';
import { BonusCardByType } from '../../common/BonusCardByType';
import { BonusesFilter } from '../../common/BonusesFilter';
import { EmptyBonusList } from '../../common/EmptyBonusList';
import { MoreBonusesButton } from '../../common/MoreBonusesButton';
import {
  ACTIVATION_CHECK_DELAY,
  BFF_BONUS_SECTIONS,
  freeSpinStates,
  fundsStates,
  MAX_ACTIVATION_CHECK_ATTEMPT,
  OTHER_BONUS_TYPES,
  riskFreeStates
} from '../../constants';
import { useBffBonusesFetchCallbacks } from '../../hooks/useBffBonusesFetchCallbacks';
import { useGetBonusesCounters } from '../../hooks/useGetBonusesCounters';
import { useBonusesStore } from '../../store';
import { BonusesListWrapper } from '../../wrappers/BonusesListWrapper';

import styles from './index.module.css';

const { FETCH_USER_DATA } = userActions;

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

  if (onRefreshClick) {
    return (
      <EmptyBonusList
        title={t('web.personaloffice.bonuses.title.unsuccessresponce')}
        onRefreshClick={onRefreshClick}
      />
    );
  }

  if (!isAllFiltersSelected) {
    return (
      <EmptyBonusList
        isEmptyByFilter={true}
        title={t('web.personaloffice.bonuses.filter.empty')}
      />
    );
  }

  return CustomEmptyState ? (
    <CustomEmptyState />
  ) : (
    <EmptyBonusList title={t('web.personaloffice.bonuses.title.emptylist')} />
  );
};

interface ButtonConfig {
  showMoreButton?: Record<string, unknown>;
  bonusHistoryButton?: Record<string, unknown>;
}

interface AllTypesBonusesListCommonProps {
  className?: string;
  amplitudeEntryPoint: string;
  contentClassName?: string;
  CustomEmptyState?: ComponentType;
  CustomSkeleton?: ComponentType;
  isCustomEmptyStateHistoryButton?: boolean;
  buttonsConfig?: ButtonConfig;
}

const AllTypesBonusesListCommon = ({
  className,
  amplitudeEntryPoint,
  contentClassName,
  CustomEmptyState,
  CustomSkeleton,
  isCustomEmptyStateHistoryButton = false,
  buttonsConfig = {
    showMoreButton: {},
    bonusHistoryButton: {}
  }
}: AllTypesBonusesListCommonProps) => {
  const { isFiltersOnBonusesEnabled = true } = useOtherSettings();
  const [reloadCount, setReloadCount] = useState(1);
  const [filters, setFilters] = useState<{
    bonusTypes: string[];
    bonusStatuses: string[];
    isDefault?: boolean;
  } | null>(null);
  const isDefaultFilters = filters?.isDefault;
  const isAllFiltersSelected =
    (filters &&
      filters?.bonusTypes.length > 1 &&
      filters?.bonusStatuses.length > 1) ||
    filters === null;
  const { pathname } = useLocation();
  const { t, f } = useI18n();
  const registrationDate = useUserStore('registrationDate');
  const logAmplitude = useLogAmplitude();

  const bffBonuses = useBonusesStore('bffBonuses');
  const { data: bonusesList } = bffBonuses;
  const { ids: bonusesIds, isNextPageExist } =
    bffBonuses.sections[BFF_BONUS_SECTIONS.ALL];
  const {
    loadBonusesList,
    loadMoreBonusesList,
    isFetchingBonuses,
    isFetchingMoreBonuses,
    isShowRefreshPage
  } = useBffBonusesFetchCallbacks({
    filters: isFiltersOnBonusesEnabled ? filters : null,
    bonusSection: BFF_BONUS_SECTIONS.ALL
  });

  const { isJackpotBonusTabEnabled } = useGetInHouseJackpotSettings();
  const { isMoreBonusesButtonEnabled = false } = useOtherSettings();
  const { allTypesBonusesList, allTypesBonusesHistory, bonusesListRedirect } =
    useGeneralRoutes();
  const isPersonalOfficeBonuses = pathname.includes(allTypesBonusesList);

  const fetchCounters = useGetBonusesCounters([
    ...(isJackpotBonusTabEnabled ? [OTHER_BONUS_TYPES.JACKPOT_WINS] : [])
  ]);

  const isActivation = useMemo(
    () =>
      Object.values(bonusesList).some(
        ({ state }) =>
          state === fundsStates.PROPOSED_ACCEPT_REQUEST_BY_GAMER ||
          state === riskFreeStates.ERF_STATE_ACTIVATION_REQUEST ||
          state === freeSpinStates.FREESPIN_ACCEPT_REQUEST
      ),
    [bonusesList]
  );

  const onCheckActivation = useCallback(() => {
    setReloadCount((prev) => prev + 1);
    loadBonusesList();
  }, [loadBonusesList]);

  const onAfterAccept = useCallback(() => {
    fetchCounters();
    loadBonusesList();
    FETCH_USER_DATA();
    scrollTo({ behavior: 'smooth' });
  }, [fetchCounters, loadBonusesList]);

  const onRefreshClick = useCallback(() => {
    fetchCounters();
    loadBonusesList();
  }, [fetchCounters, loadBonusesList]);

  useEffect(() => {
    logAmplitude({
      actionName: LOG_ACTIONS.BONUSES_OPEN,
      attributes: {
        bonus_tab: 'bonuses',
        registration_date: f
          .getDateTime({ date: registrationDate?.replace('Z', '') }) // time on UTC-0
          .toFormat(DATE_FORMATS_TYPES.API_WITH_TIME),
        entry_point: amplitudeEntryPoint
      }
    });
  }, []);

  useEffect(() => {
    if (isFiltersOnBonusesEnabled && filters) {
      loadBonusesList();
    } else if (!isFiltersOnBonusesEnabled) {
      loadBonusesList();
    }
  }, [filters, isFiltersOnBonusesEnabled]);

  useTimeout(
    onCheckActivation,
    !isActivation || reloadCount > MAX_ACTIVATION_CHECK_ATTEMPT
      ? null
      : ACTIVATION_CHECK_DELAY * reloadCount
  );

  // TODO: temporary solution until PersonalOfficeWrapper uses TS
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const UnsafeWrapper = PersonalOfficeWrapper as any;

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
    <UnsafeWrapper wrapperClassName={clsx([className, styles.wrapper])}>
      {isFiltersOnBonusesEnabled && <BonusesFilter onFilterSet={setFilters} />}
      {isFetchingBonuses ? (
        skeleton
      ) : (
        <div className={styles.wrapper}>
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
            <Box className={contentClassName} direction="column">
              {bonusesIds.map((bonusId) => (
                <BonusCardByType
                  key={bonusId}
                  bonusId={bonusId}
                  onAccept={onAfterAccept}
                  onWagerAccept={onAfterAccept}
                />
              ))}
            </Box>
          )}
          <Box
            className={styles.buttonsContainer}
            data-role="bonuses-list-buttons-container"
          >
            {isNextPageExist && (
              <Button
                size="m"
                actionType="color3"
                intent="quaternary"
                onClick={loadMoreBonusesList}
                processing={isFetchingMoreBonuses}
                data-role="show-more-button"
                {...buttonsConfig?.showMoreButton}
              >
                {t('web.personaloffice.bonuses.button.showmore')}
              </Button>
            )}
            {!isShowRefreshPage && !isCustomEmptyStateHistoryButton && (
              <Button
                data-role="bonus-history-btn"
                component={LocalizedLink}
                to={allTypesBonusesHistory}
                size="m"
                actionType="color3"
                intent="secondary"
                {...buttonsConfig?.bonusHistoryButton}
              >
                {t('web.personaloffice.bonuses.button.bonushistory')}
              </Button>
            )}

            {isMoreBonusesButtonEnabled &&
              isPersonalOfficeBonuses &&
              bonusesIds.length > 0 &&
              !isNextPageExist &&
              isDefaultFilters && (
                <MoreBonusesButton
                  title={t('web.personaloffice.bonuses.morebonuses.button')}
                  link={bonusesListRedirect}
                  onClick={() =>
                    logAmplitude({
                      actionName: LOG_ACTIONS.BONUSES_MORE_BONUSES,
                      attributes: { bonus_tab: 'bonuses' }
                    })
                  }
                />
              )}
          </Box>
        </div>
      )}
    </UnsafeWrapper>
  );
};

interface AllTypesBonusesListProps {
  className: string;
  amplitudeEntryPoint?: string;
  contentClassName?: string;
  CustomEmptyState?: ComponentType;
  CustomSkeleton?: ComponentType;
  buttonsConfig?: ButtonConfig;
}

const AllTypesBonusesList = ({
  className,
  contentClassName,
  CustomEmptyState,
  CustomSkeleton,
  buttonsConfig,
  amplitudeEntryPoint = 'profile'
}: AllTypesBonusesListProps) => {
  return (
    <SelfExcludedWrapper>
      <BonusHunterWrapper>
        <BonusesListWrapper />
        <AllTypesBonusesListCommon
          className={className}
          contentClassName={contentClassName}
          CustomEmptyState={CustomEmptyState}
          CustomSkeleton={CustomSkeleton}
          buttonsConfig={buttonsConfig}
          amplitudeEntryPoint={amplitudeEntryPoint}
        />
      </BonusHunterWrapper>
    </SelfExcludedWrapper>
  );
};

export default AllTypesBonusesList;
