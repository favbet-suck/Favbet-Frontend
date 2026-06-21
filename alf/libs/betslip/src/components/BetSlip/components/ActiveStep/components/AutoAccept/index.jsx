import { useCallback, useMemo } from 'react';
import clsx from 'clsx';
import { AText, Box, Radio } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { useIsLoggedIn } from '@namespace/user/src/store';
import { TYPE_CHANGES } from '../../../../../../constants';
import {
  betslipActions,
  useBasketField,
  useBetsCount
} from '../../../../../../store';

import styles from './index.module.css';

const { SET_TYPE_CHANGES } = betslipActions;

const AutoAccept = ({
  isShowBetterOddsButton,
  isShowForOneClickBet = false,
  isDesktop = false,
  className = ''
}) => {
  const { t } = useI18n();
  const isLoggedIn = useIsLoggedIn();
  const betsCount = useBetsCount();
  const typeChanges =
    useBasketField('type_changes') ?? TYPE_CHANGES.ALL_WARNINGS;
  const isShowRadioBtn = useMemo(
    () =>
      (isShowForOneClickBet || betsCount > 0) &&
      (isShowBetterOddsButton || isLoggedIn),
    [isShowForOneClickBet, betsCount, isShowBetterOddsButton, isLoggedIn]
  );

  const onRadioChange = useCallback((e) => {
    SET_TYPE_CHANGES({ typeChange: Number(e.target.value) });
  }, []);

  return (
    isShowRadioBtn && (
      <Box
        direction="column"
        gap={isDesktop ? 's' : 'm'}
        className={clsx([isDesktop && styles.checkboxContainer, className])}
        data-role="betslip-auto-accept-wrapper"
        flexGrow={isDesktop ? 0 : 1}
        justify={isDesktop ? 'start' : 'between'}
      >
        <AText
          className={styles.textWrap}
          size="m"
          breed="B"
          color="betslip_txt_color_1"
        >
          {t('betslip.checkbox.autoAcceptOdds')}
        </AText>
        <Box gap={isDesktop ? 'l' : 'ms'}>
          <Radio
            key="radio-acceptAllWarnings"
            data-role="accept-no"
            name="acceptType"
            label={t('betslip.radio.acceptAllWarnings')}
            value={String(TYPE_CHANGES.ALL_WARNINGS)}
            checked={typeChanges === TYPE_CHANGES.ALL_WARNINGS}
            onChange={onRadioChange}
            size={isDesktop ? 's' : 'm'}
            classNames={{
              inputClassName: styles.inputClassName,
              radioClassName: styles.radioClassName,
              labelTextClassName: styles.labelTextClassName
            }}
          />
          <Radio
            key="radio-acceptAllOdds"
            data-role="accept-all"
            name="acceptType"
            label={t('betslip.radio.acceptAllOdds')}
            value={String(TYPE_CHANGES.ACCEPT_ALL_ODDS)}
            checked={typeChanges === TYPE_CHANGES.ACCEPT_ALL_ODDS}
            onChange={onRadioChange}
            size={isDesktop ? 's' : 'm'}
            classNames={{
              inputClassName: styles.inputClassName,
              radioClassName: styles.radioClassName,
              labelTextClassName: styles.labelTextClassName
            }}
          />
          <Radio
            key="radio-acceptBetterOdds"
            data-role="accept-better"
            name="acceptType"
            label={t('betslip.radio.acceptBetterOdds')}
            value={String(TYPE_CHANGES.ACCEPT_BETTER_ODDS)}
            checked={typeChanges === TYPE_CHANGES.ACCEPT_BETTER_ODDS}
            onChange={onRadioChange}
            size={isDesktop ? 's' : 'm'}
            classNames={{
              inputClassName: styles.inputClassName,
              radioClassName: styles.radioClassName,
              labelTextClassName: styles.labelTextClassName
            }}
          />
        </Box>
      </Box>
    )
  );
};

export default AutoAccept;
