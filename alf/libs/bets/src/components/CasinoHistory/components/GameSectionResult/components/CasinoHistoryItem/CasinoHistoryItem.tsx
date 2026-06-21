import clsx from 'clsx';
import { isEmpty } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { TextCopy } from '@namespace/common';
import { Icon } from '@namespace/icons2';
import {
  CASINO_BET_DETAILS_RESULT_COLOR,
  CASINO_BET_RESULT_STATUS_ICON_FILL
} from '../../../../../../constants';
import { copyBetText } from '../../../../../../utils/copyBetText';
import { formatBetNumber } from '../../../../../../utils/formatBetNumber';
import { CasinoHistoryItemProps } from '../../../../types';

import styles from '../../index.module.css';

export const CasinoHistoryItem = ({
  roundData,
  roundId,
  gameName,
  providerName,
  date,
  translate,
  status = 'undefined',
  isShowBonusIcon,
  isNeedCopy = false,
  customLabel,
  customFont,
  customContainerItem,
  customLabelWrapper,
  iconConfig,
  isNeedIconOpacity
}: CasinoHistoryItemProps) => {
  const {
    providerTotalBet = 0,
    providerFreeSpinWins = [],
    providerJackpotWins = [],
    providerTournamentWins = [],
    providerWins = [],
    providerRefunds = []
  } = roundData;

  const winResult = [
    ...providerWins,
    ...providerFreeSpinWins,
    ...providerJackpotWins,
    ...providerTournamentWins
  ];

  const { iconPosition, iconSize = 'xs' } = iconConfig || {};
  const safeStatus = Object.hasOwn(CASINO_BET_RESULT_STATUS_ICON_FILL, status)
    ? (status as keyof typeof CASINO_BET_RESULT_STATUS_ICON_FILL)
    : 'undefined';

  const copyText = copyBetText({
    roundId: roundId ?? 0,
    gameName: gameName ?? '',
    providerName: providerName ?? '',
    date,
    providerTotalBet,
    winResult,
    translate
  });

  return (
    <Box className={clsx(styles.containerItem, customContainerItem)}>
      <Box
        className={clsx(iconPosition && styles[iconPosition])}
        margin="0 s 0 0"
      >
        <Icon
          className={clsx(isNeedIconOpacity && styles.icon)}
          data-role="casino-history-item-status"
          size={iconSize}
          color={CASINO_BET_DETAILS_RESULT_COLOR[safeStatus]}
          name={`icons/general/state/${CASINO_BET_RESULT_STATUS_ICON_FILL[safeStatus]}`}
        />
      </Box>
      <Box direction="column" gap="xs" flexGrow={1}>
        <Box className={clsx(styles.labelWrapper, customLabelWrapper)}>
          <Box gap="xs">
            <AText
              size="s"
              breed="B"
              color="po_txt_color_1"
              className={customFont}
            >
              {`ID ${roundId}`}
            </AText>
            <TextCopy
              gap="xs"
              breed="R"
              iconSize="xs"
              iconLink="icons/general/action/ic_copy"
              color="po_txt_color_1"
              textCopy={roundId}
              textNotify="ID"
              dataRoles={{
                dataRoleText: 'casino-history-copyId-value',
                dataRoleIcon: 'casino-history-copyId-icon'
              }}
            />
          </Box>
          {!isEmpty(providerFreeSpinWins) && (
            <AText
              size="2xs"
              breed="BU"
              transform="uppercase"
              className={clsx(styles.label, customLabel)}
            >
              {translate('bets.betsCasino.history.freeSpin')}
            </AText>
          )}
          {!isEmpty(providerJackpotWins) && (
            <AText
              size="2xs"
              breed="BU"
              transform="uppercase"
              className={clsx(styles.label, customLabel)}
            >
              {translate('bets.betsCasino.history.jackpot')}
            </AText>
          )}
          {!isEmpty(providerTournamentWins) && (
            <AText
              size="2xs"
              breed="BU"
              transform="uppercase"
              className={clsx(styles.label, customLabel)}
            >
              {translate('bets.betsCasino.history.tournament')}
            </AText>
          )}
        </Box>
        <Box justify="between">
          <AText
            data-role="casino-history-item-date"
            size="s"
            breed="R"
            color="po_txt_color_3"
            className={customFont}
          >
            {date}
          </AText>
          <Box align="start">
            <Box align="center" className={styles.minWidth}>
              <AText
                className={styles.paddingText}
                size="s"
                breed="R"
                color="po_txt_color_3"
              >
                {translate('bets.betsCasino.history.bet')}
              </AText>
              {isShowBonusIcon && (
                <Icon
                  className={styles.margin}
                  size="xs"
                  name="icons/user_menu/bonuses"
                />
              )}
              <AText
                size="s"
                breed="B"
                color="po_txt_color_1"
                data-role="casino-history-item-betSum"
              >
                {formatBetNumber(providerTotalBet) || 0}
              </AText>
            </Box>
            <Box
              direction="column"
              className={clsx(styles.wrapperResult, styles.minWidth)}
            >
              {winResult?.length < 4 ? (
                winResult.map((item, index) => {
                  const key = `${roundId}-win-${index}`;
                  return (
                    <Box key={key}>
                      <AText
                        className={styles.paddingText}
                        size="s"
                        breed="R"
                        color="po_txt_color_3"
                      >
                        {translate('bets.betsCasino.history.win')}
                      </AText>
                      <AText
                        data-role="casino-history-item-win"
                        size="s"
                        breed="B"
                        color="po_txt_color_1"
                      >
                        {formatBetNumber(item)}
                      </AText>
                    </Box>
                  );
                })
              ) : (
                <>
                  <Box>
                    <AText
                      className={styles.paddingText}
                      size="s"
                      breed="R"
                      color="po_txt_color_3"
                    >
                      {translate('bets.betsCasino.history.win')}
                    </AText>
                    <AText
                      className={styles.multiWin}
                      size="s"
                      breed="B"
                      color="po_txt_color_1"
                    >
                      {formatBetNumber(
                        winResult
                          .reduce<number>(
                            (total, item) => total + parseFloat(String(item)),
                            0
                          )
                          .toFixed(2)
                      )}
                    </AText>
                  </Box>
                  <AText
                    className={styles.multiWin}
                    size="s"
                    breed="B"
                    color="po_txt_color_1"
                  >
                    {translate('bets.betsCasino.history.roundsWin', [
                      winResult.length
                    ])}
                  </AText>
                </>
              )}
              {providerRefunds?.map((item, index) => {
                const key = `${roundId}-refund-${index}`;
                return (
                  <Box key={key}>
                    <AText
                      className={styles.paddingText}
                      size="s"
                      breed="R"
                      color="po_txt_color_3"
                    >
                      {translate('bets.betsCasino.history.refund')}
                    </AText>
                    <AText size="s" breed="B" color="po_txt_color_1">
                      {formatBetNumber(item)}
                    </AText>
                  </Box>
                );
              })}
            </Box>
          </Box>
        </Box>
      </Box>
      {isNeedCopy && (
        <Box left="m">
          <TextCopy
            breed="R"
            size="s"
            color="po_txt_color_3"
            textCopy={copyText}
            gap="m"
          />
        </Box>
      )}
    </Box>
  );
};
