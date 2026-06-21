import { useCallback, useEffect } from 'react';
import { AText, Box, Button } from '@alf/uikit';
import { LOG_ACTIONS, logNewRelicAction } from '@namespace/analytics';
import { useGeneralRoutes } from '@namespace/cms';
import { CURRENCY_CODE_TO_SYMBOL } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useHistory, useSearchParams } from '@namespace/router';
import { useLogout } from '@namespace/user';

import styles from './index.module.css';

const SummaryItem = ({ title, value }) => (
  <Box top="s">
    <AText size="m">
      {title}
      <AText breed="B">{value}</AText>
    </AText>
  </Box>
);

const handleLogOutSuccess = (id) =>
  logNewRelicAction(LOG_ACTIONS.REALITY_CHECK_LOGOUT, { userId: id });

const RealityCheckPage = () => {
  const { replace } = useHistory();
  const { responsibleGambling, home, sportBetsHistory } = useGeneralRoutes();

  const { t } = useI18n();
  const {
    hours = '',
    minutes = '',
    total = '',
    win = '',
    bets = '',
    currency = '',
    redirectUrl = home
  } = useSearchParams();

  const { logout } = useLogout(handleLogOutSuccess);

  const handleContinueLogNewRelicAction = useCallback(
    () => logNewRelicAction(LOG_ACTIONS.REALITY_CHECK_CONTINUE),
    []
  );

  const handleContinue = useCallback(() => {
    handleContinueLogNewRelicAction();
    replace(redirectUrl);
  }, [replace, handleContinueLogNewRelicAction, redirectUrl]);

  const goToRealityCheck = useCallback(() => {
    handleContinueLogNewRelicAction();
    replace(responsibleGambling);
  }, [replace, handleContinueLogNewRelicAction, responsibleGambling]);

  const goToSportBetsHistory = useCallback(() => {
    handleContinueLogNewRelicAction();
    replace(sportBetsHistory);
  }, [replace, handleContinueLogNewRelicAction]);

  useEffect(() => {
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  return (
    <Box
      justify="end"
      align="center"
      className={styles.wrapper}
      direction="column"
    >
      <Box direction="column" className={styles.popupWrapper}>
        <Box className={styles.header} align="center" padding="0 ms">
          <AText color="po_txt_color_2" size="l" breed="B">
            {t('web.responsibleGamblingPage.title')}
          </AText>
        </Box>
        <Box direction="column" padding="ms">
          <AText size="l" breed="B">
            {t('web.responsibleGamblingPage.realityCheckReport', [
              hours > 0
                ? t('web.responsibleGamblingPage.realityCheckReport.hours', [
                    hours
                  ])
                : '',
              minutes
            ])}
          </AText>
          <Box
            direction="column"
            margin="s 0 0 0"
            className={styles.content}
            padding="0 0 m 0"
          >
            <AText size="m">
              {t(
                'web.responsibleGamblingPage.realityCheckReport.sessionSummary'
              )}
            </AText>
            <SummaryItem
              title={t('web.responsibleGamblingPage.realityCheckReport.win')}
              value={` ${win}${CURRENCY_CODE_TO_SYMBOL[currency]}`}
            />
            <SummaryItem
              title={t('web.responsibleGamblingPage.realityCheckReport.lose')}
              value={` ${total}${CURRENCY_CODE_TO_SYMBOL[currency]}`}
            />
            <SummaryItem
              title={t(
                'web.responsibleGamblingPage.realityCheckReport.totalBets'
              )}
              value={` ${bets}${CURRENCY_CODE_TO_SYMBOL[currency]}`}
            />
            <AText
              decoration="underline"
              size="l"
              breed="R"
              onClick={goToSportBetsHistory}
              className={styles.link}
              color="accent_color_4"
            >
              {t(
                'web.responsibleGamblingPage.realityCheckReport.viewTransactionHistory'
              )}
            </AText>
          </Box>
        </Box>
        <Box
          direction="column"
          align="center"
          justify="center"
          margin="0 m m m"
        >
          <AText size="m">
            {t('web.responsibleGamblingPage.realityCheckReport.helpText')}
            <AText
              decoration="underline"
              size="m"
              breed="R"
              onClick={goToRealityCheck}
              className={styles.link}
              color="accent-color-1"
            >
              {t('web.responsibleGamblingPage.realityCheckReport.rgPage')}
            </AText>
          </AText>
          <Button
            intent="primary"
            actionType="color1"
            size="l"
            onClick={handleContinue}
            className={styles.button}
          >
            {t('realityCheck.notice.continue')}
          </Button>
          <Button
            intent="quaternary"
            actionType="color1"
            size="l"
            onClick={logout}
            className={styles.logoutButton}
          >
            {t('realityCheck.notice.logout')}
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default RealityCheckPage;
