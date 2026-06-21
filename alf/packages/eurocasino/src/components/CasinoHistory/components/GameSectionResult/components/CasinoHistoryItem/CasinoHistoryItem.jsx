import clsx from 'clsx';
import { isEmpty } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import {
  CASINO_BET_DETAILS_RESULT_COLOR,
  CASINO_BET_RESULT_STATUS_ICON_FILL
} from '@namespace/bets';
import { TextCopy } from '@namespace/common';
import { Icon } from '@namespace/icons2';

import styles from '../../index.module.css';

const formatNumber = (num) => {
  const parsed = parseFloat(num);

  if (parsed % 1 === 0) {
    return parsed.toFixed(0);
  }

  return parsed.toString();
};

export const CasinoHistoryItem = ({
  roundData,
  roundId,
  gameName,
  providerName,
  date,
  translate,
  status,
  isShowBonusIcon,
  isNeedCopy = false,
  customLabel,
  customFont,
  customContainerItem,
  customLabelWrapper,
  iconConfig,
  isNeedIconOpacity
}) => {
  const {
    providerTotalBet = 0,
    providerFreeSpinWins,
    providerJackpotWins,
    providerTournamentWins,
    providerWins,
    providerRefunds
  } = roundData;

  const winResult = [
    ...providerWins,
    ...providerFreeSpinWins,
    ...providerJackpotWins,
    ...providerTournamentWins
  ];

  const { iconPosition, iconSize = 'xs' } = iconConfig || {};

  const copyText = `${translate(
    'web.casinohistory.copyRound.roundId'
  )}: ${roundId}
${translate('web.casinohistory.copyRound.gameName')}: ${gameName}
${translate('web.casinohistory.copyRound.providerName')}: ${providerName},
${translate('web.casinohistory.copyRound.betTime')}: ${date}
${translate('web.casinohistory.copyRound.bet')}: ${providerTotalBet}
${translate('web.casinohistory.copyRound.result')}: ${winResult.join(', ')}`;

  return (
    <Box className={clsx(styles.containerItem, customContainerItem)}>
      <Box
        className={clsx(iconPosition && styles[iconPosition])}
        margin="0 xs 0 0"
      >
        <Icon
          className={clsx(isNeedIconOpacity && styles.icon)}
          data-role="casino-history-item-status"
          size={iconSize}
          color={CASINO_BET_DETAILS_RESULT_COLOR[status]}
          name={`icons/general/state/${CASINO_BET_RESULT_STATUS_ICON_FILL[status]}`}
        />
      </Box>
      <Box direction="column" gap="s" flexGrow={1}>
        <Box
          className={clsx(styles.labelWrapper, customLabelWrapper)}
          justify="between"
          align="center"
        >
          <Box gap="xs">
            <AText
              size="s"
              breed="R"
              color="po_txt_color_1"
              className={customFont}
            >
              {`ID ${roundId}`}
            </AText>
            <TextCopy
              gap="xs"
              breed="R"
              iconSize="xs"
              iconLink="icons/general/action/copy"
              color="po_txt_color_3"
              textCopy={roundId}
              textNotify="ID"
              dataRoles={{
                dataRoleText: 'casino-history-copyId-value',
                dataRoleIcon: 'casino-history-copyId-icon'
              }}
            />

            <Box gap="xs" className={styles.labelsBox}>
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
              {!isEmpty(providerTournamentWins) && ( // TODO: refactor styles to be normally visible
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
          </Box>

          <AText
            data-role="casino-history-item-date"
            size="xs"
            breed="R"
            color="po_txt_color_3"
            className={customFont}
          >
            {date}
          </AText>
        </Box>
        <Box justify="between">
          <Box align="start" justify="between" flexGrow={1}>
            <Box className={styles.minWidth} direction="column" gap="xxs">
              <AText
                className={styles.paddingText}
                size="s"
                breed="R"
                color="po_txt_color_3"
              >
                {translate('bets.betsCasino.history.bet')}:
              </AText>
              <Box gap="xs" align="center">
                {isShowBonusIcon && (
                  <Icon size="xs" name="icons/user_menu/bonuses" />
                )}
                <AText
                  size="s"
                  breed="B"
                  color="po_txt_color_1"
                  data-role="casino-history-item-betSum"
                >
                  {formatNumber(providerTotalBet) || 0} &#8372;
                </AText>
              </Box>
            </Box>
            <Box
              direction="column"
              className={clsx(styles.wrapperResult, styles.minWidth)}
            >
              {winResult?.length < 4 ? (
                winResult.map((item, index) => {
                  const key = `${roundId}-win-${index}`;
                  return (
                    <Box key={key} direction="column" gap="xxs">
                      <Box>
                        <AText
                          className={styles.paddingText}
                          size="s"
                          breed="R"
                          color="po_txt_color_3"
                        >
                          {translate('bets.betsCasino.history.win')}:
                        </AText>
                      </Box>
                      <Box>
                        <AText
                          data-role="casino-history-item-win"
                          size="s"
                          breed="B"
                          color="po_txt_color_1"
                        >
                          {formatNumber(item)} &#8372;
                        </AText>
                      </Box>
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
                      {translate('bets.betsCasino.history.win')}:
                    </AText>
                    <AText
                      className={styles.multiWin}
                      size="s"
                      breed="B"
                      color="po_txt_color_1"
                    >
                      {formatNumber(
                        winResult
                          .reduce((total, item) => total + parseFloat(item), 0)
                          .toFixed(2)
                      )}{' '}
                      &#8372;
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
                      {formatNumber(item)}
                    </AText>
                  </Box>
                );
              })}
            </Box>
            {isNeedCopy && (
              <Box className={styles.copyItemWrapper}>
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
        </Box>
      </Box>
    </Box>
  );
};
