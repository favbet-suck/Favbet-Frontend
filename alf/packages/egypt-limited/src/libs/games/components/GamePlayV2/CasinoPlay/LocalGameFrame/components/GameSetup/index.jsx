import { AText, Box, Button } from '@alf/uikit';
import { DEMO_MODE, REAL_MODE } from '@namespace/games';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useBettingCurrency } from '@namespace/user/src/store';

import styles from './index.module.css';

const GameSetup = ({ game = {}, setPlayMode, visible }) => {
  const { t } = useI18n();

  const { hasDemoSupport } = game;
  const bettingCurrency = useBettingCurrency();

  const handleRealPlayClick = () => {
    setPlayMode(REAL_MODE);
  };

  const handleDemoPlayClick = () => {
    setPlayMode(DEMO_MODE);
  };

  if (!visible) {
    return null;
  }

  return (
    <Box className={styles.gameSetupWrapper} align="center" justify="center">
      <Box className={styles.overlay} />
      <Box className={styles.contentWrapper} direction="column" align="center">
        <AText size="l" color="txt_color_1" className={styles.title}>
          {`${t('web.games.balanceDisplayedIn')} ${bettingCurrency}`}
        </AText>
        <Box gap="s">
          <Button
            onClick={handleRealPlayClick}
            actionType="color1"
            intent="primary"
            size="l"
            iconLeft={
              <Icon
                color="btn_primary_txt_color_1"
                name="icons/general/action/play"
              />
            }
          >
            {t('web.games.play')}
          </Button>
          {hasDemoSupport && (
            <Button
              onClick={handleDemoPlayClick}
              actionType="color2"
              size="l"
              iconLeft={
                <Icon
                  color="btn_primary_txt_color_2"
                  name="icons/general/action/play"
                />
              }
            >
              {t('web.games.demo')}
            </Button>
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default GameSetup;
