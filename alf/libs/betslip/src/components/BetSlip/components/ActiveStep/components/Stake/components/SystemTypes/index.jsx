import { useCallback, useEffect, useMemo, useState } from 'react';
import { xor } from 'lodash-es';
import { equals } from 'ramda';
import { AText, Box, Button } from '@alf/uikit';
import {
  BET_TYPES,
  BET_TYPES_BETS_LENGTH
} from '@namespace/bets/src/constants';
import { usePrevious } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import {
  betslipActions,
  useBasketFields,
  useBetslipStore
} from '../../../../../../../../store';
import SystemType from './components/SystemType';

import styles from './index.module.css';

const rowsVariantsCount = 8;

const { SET_STORE_TYPE } = betslipActions;

const SystemTypes = ({ isMbn = false, isNeedChangeBetType = true }) => {
  const [showAll, setShowAll] = useState(false);
  const { bets, validBets, isComplexSystem } = useBetslipStore([
    'bets',
    'validBets',
    'isComplexSystem'
  ]);
  const { t } = useI18n();

  let selectedVariants = [1];

  const {
    count_variants: countVariants,
    type: basketType,
    variants = [],
    types = [],
    selected_variants: storeSelectedVariants
  } = useBasketFields([
    'count_variants',
    'type',
    'variants',
    'types',
    'selected_variants'
  ]);

  if (storeSelectedVariants.length) {
    selectedVariants = storeSelectedVariants;
  }

  const setSystemType = useCallback(
    (betType, selectedSystems) => SET_STORE_TYPE({ betType, selectedSystems }),
    []
  );

  const chooseBets = useMemo(() => bets.filter((b) => b.choose), [bets]);

  const newSystemType = useMemo(
    () =>
      types.find(
        (type) =>
          type !== BET_TYPES.SINGLE &&
          type !== basketType &&
          chooseBets.length >= BET_TYPES_BETS_LENGTH[type]
      ),
    [types, basketType, chooseBets]
  );

  const handleChangeType = useCallback(() => {
    const selectedSystems =
      newSystemType === BET_TYPES.MULTI_SYSTEM ? [1] : [validBets.length - 1];
    if (newSystemType) {
      SET_STORE_TYPE({ betType: newSystemType, selectedSystems });
    }
  }, [newSystemType, validBets]);

  const handleClickType = useCallback(
    (variant) => {
      let selectedSystems = isComplexSystem
        ? xor(selectedVariants, [variant])
        : [variant];

      if (isComplexSystem && !selectedSystems.length) {
        selectedSystems = selectedVariants;
      }

      setSystemType(basketType, selectedSystems);
    },
    [selectedVariants, basketType]
  );

  const fixedCount = useMemo(
    () =>
      bets.reduce(
        (acc, outcome) => (outcome.fixed && outcome.choose ? acc + 1 : acc),
        0
      ),
    [bets]
  );

  const preparedVariants = useMemo(
    () =>
      [...variants]
        // .filter((v) => v < validBets.length || validBets.length === 1)
        .sort((a, b) => b - a),
    [variants, validBets]
  );

  const slicedVariants = useMemo(
    () =>
      !showAll
        ? preparedVariants.slice(0, rowsVariantsCount)
        : preparedVariants,
    [preparedVariants, showAll, rowsVariantsCount]
  );

  const prevSlicedVariants = usePrevious(slicedVariants);

  useEffect(() => {
    if (isMbn && !equals(slicedVariants, prevSlicedVariants)) {
      handleClickType(slicedVariants[0]);
    }
  }, [isMbn, handleClickType, prevSlicedVariants, slicedVariants]);

  const showButton = useMemo(
    () => preparedVariants.length > rowsVariantsCount && !showAll,
    [preparedVariants, rowsVariantsCount, showAll]
  );

  const systemTitles = useMemo(
    () =>
      preparedVariants.reduce((acc, variant) => {
        acc[variant] = `${fixedCount ? `${fixedCount}F + ` : ''}${variant}/${
          isComplexSystem ? variants.length : chooseBets.length
        }`;
        return acc;
      }, {}),
    [preparedVariants, fixedCount, isComplexSystem, chooseBets]
  );

  const showMoreHandler = useCallback(() => setShowAll(true), []);

  if (basketType === BET_TYPES.SINGLE) {
    return (
      <div className={styles.singleBet}>
        <div className={styles.changeTypeContainer}>
          <Box direction="column">
            <AText
              size="s"
              color="betslip_txt_color_1"
              data-role="betslip-system-types-bet-type"
            >
              {t('betslip.stake.betType')}
            </AText>
            <AText
              size="l"
              breed="BU"
              color="betslip_txt_color_1"
              data-role="betslip-system-types-event-type-name"
            >
              {t(`betslip.stake.systemTypes.${basketType}`)}
            </AText>
          </Box>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.general}>
      <Box
        justify="between"
        align="center"
        className={styles.changeTypeContainer}
      >
        <Box direction="column">
          <AText
            size="s"
            color="betslip_txt_color_1"
            data-role="betslip-system-types-bet-type"
          >
            {t('betslip.stake.betType')}
          </AText>
          <AText
            size="l"
            breed="BU"
            color="betslip_txt_color_1"
            data-role="betslip-system-types-event-type-name"
          >
            {t(`betslip.stake.systemTypes.${basketType}`)}
          </AText>
        </Box>
        {isNeedChangeBetType && (
          <Button
            intent="quaternary"
            actionType="color3"
            iconLeft={<Icon size="m" name="icons/general/action/edit" />}
            disabled={!newSystemType}
            onClick={handleChangeType}
            data-role="betslip-system-types-button-change-type"
          >
            {t('betslip.stake.changeType')}
          </Button>
        )}
      </Box>
      {(basketType === BET_TYPES.SYSTEM ||
        basketType === BET_TYPES.MULTI_SYSTEM) && (
        <Box direction="column" align="center">
          <div
            className={`${styles.typesContainer} ${
              showButton ? styles.showMoreOverflow : ''
            }`}
          >
            {slicedVariants.map((variant) => (
              <SystemType
                key={variant}
                systemTitle={systemTitles[variant]}
                selected={
                  isComplexSystem
                    ? selectedVariants.includes(variant)
                    : variant === countVariants
                }
                onClick={() => handleClickType(variant)}
              />
            ))}
          </div>
          {showButton && (
            <Button
              intent="quaternary"
              actionType="color3"
              className={styles.showMoreSystems}
              onClick={showMoreHandler}
            >
              {t('betslip.stake.systemTypes.showMore')}
            </Button>
          )}
        </Box>
      )}
    </div>
  );
};

export default SystemTypes;
