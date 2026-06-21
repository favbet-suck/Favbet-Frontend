import { useRef } from 'react';
import { noop } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { useOnSlideMove } from '@namespace/common';
import { useScreenSize } from '@namespace/device';
import { useProviderByServiceId } from '@namespace/games';
import { SingleProviderJackpotDataType } from '@namespace/games/src/store/types';
import { CasinoTypeUnion } from '@namespace/games/src/types';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import ProviderImage from '../../ProviderImage';
import { JACKPOT_IDENTIFIERS } from '../constants';
import { useLoadJackpotByProviderGames } from '../useLoadJackpotByProviderGames';
import { AmusnetJackpotItem } from './AmusnetJackpotItem';
import { JackpotGamesCarousel } from './JackpotGamesCarousel';

import styles from './index.module.css';

type JackpotAmusnetProps = {
  jackpotIdentifier: (typeof JACKPOT_IDENTIFIERS)[keyof typeof JACKPOT_IDENTIFIERS];
  jackpot: SingleProviderJackpotDataType;
  jackpotAction?: string;
  currency: string;
  providedServiceId: string;
  handleJackpotClick?: (action: string) => void;
  casinoType: CasinoTypeUnion;
  feedName: string;
  isProviderPage?: boolean;
};

export const JackpotAmusnet = ({
  jackpotIdentifier,
  jackpot,
  jackpotAction,
  currency,
  providedServiceId,
  handleJackpotClick = noop,
  casinoType,
  feedName,
  isProviderPage
}: JackpotAmusnetProps) => {
  const { t } = useI18n();
  const ref = useRef(null);

  const { providerLogo, providerColoredLogo, providerId, providerName } =
    useProviderByServiceId(providedServiceId);

  const { handleClickOnMove, setIsMove } = useOnSlideMove();

  const jpGames = useLoadJackpotByProviderGames({
    providerId,
    jackpotIdentifier,
    feedName
  });

  const screenSize = useScreenSize(true);
  const isMobileJackpotView = screenSize < 768;
  const showDesktopCarousel = screenSize > 1320;
  const jackpotLevels = jackpot.levels;

  const mainAmusnetJp = jackpotLevels[0];
  const mainAmusnetJpType = mainAmusnetJp.type;

  if (isMobileJackpotView && !isProviderPage) {
    return (
      <LocalizedLink
        className={styles.amusnetJpWrapper}
        onClick={() =>
          jackpotAction ? handleJackpotClick(jackpotAction) : noop()
        }
        to={jackpotAction!}
        ref={ref}
      >
        <Box
          align="end"
          justify="center"
          gap="s"
          className={styles.amusnetJpMobileLobby}
        >
          <Box direction="column" align="start">
            <Box direction="column">
              <AText
                breed="RU"
                color="txt_color_1"
                className={styles.amusnetMainJpTitle}
              >
                {t('web.games.widget.jackpot.amusnet')}
              </AText>
              <Box top="xs">
                <AmusnetJackpotItem
                  key={`${jackpotIdentifier}_${mainAmusnetJpType}`}
                  jackpotAmount={Number(mainAmusnetJp.currentWin)}
                  jackpotIdentifier={jackpotIdentifier}
                  currency={currency}
                  levelIndex={0}
                  isCentsHidden={true}
                />
              </Box>
            </Box>
            <Box top="s">
              <JackpotGamesCarousel games={jpGames} casinoType={casinoType} />
            </Box>
            <Box style={{ alignSelf: 'center' }} top="s">
              {providerLogo && providerColoredLogo && (
                <ProviderImage
                  label={providerName}
                  providerLogo={providerLogo}
                  providerColoredLogo={providerColoredLogo}
                  classNames={{
                    providerLogoClassName: styles.jackpotProviderImage
                  }}
                />
              )}
            </Box>
          </Box>
        </Box>
      </LocalizedLink>
    );
  }

  if (isMobileJackpotView && isProviderPage) {
    return (
      <LocalizedLink
        className={styles.amusnetJpWrapper}
        onClick={() =>
          jackpotAction ? handleJackpotClick(jackpotAction) : noop()
        }
        to={jackpotAction!}
        ref={ref}
      >
        <Box
          align="center"
          justify="center"
          className={styles.amusnetJpMobileProvider}
        >
          <Box direction="column" align="start" gap="s">
            <Box
              direction="column"
              align="start"
              className={styles.mainJpWrapper}
            >
              <AText
                breed="RU"
                color="txt_color_1"
                className={styles.amusnetMainJpTitle}
              >
                {t('web.games.widget.jackpot.amusnet')}
              </AText>
              <Box top="xs">
                <AmusnetJackpotItem
                  key={`${jackpotIdentifier}_${mainAmusnetJpType}`}
                  jackpotAmount={Number(mainAmusnetJp.currentWin)}
                  jackpotIdentifier={jackpotIdentifier}
                  currency={currency}
                  levelIndex={0}
                  isCentsHidden={true}
                />
              </Box>
            </Box>
            <Box align="start" justify="between">
              <Box direction="column" gap="s">
                {jackpotLevels.map(
                  (jackpotLvl, levelIndex) =>
                    Boolean(levelIndex) && (
                      <AmusnetJackpotItem
                        key={`${jackpotIdentifier}_${jackpotLvl.type}`}
                        jackpotAmount={Number(jackpotLvl.currentWin)}
                        jackpotIdentifier={jackpotIdentifier}
                        currency={currency}
                        levelIndex={levelIndex}
                        isCentsHidden={true}
                      />
                    )
                )}
              </Box>
            </Box>
          </Box>
        </Box>
      </LocalizedLink>
    );
  }

  if (!isMobileJackpotView) {
    return (
      <LocalizedLink
        className={styles.amusnetJpWrapper}
        onClick={(e: React.MouseEvent<HTMLAnchorElement>) =>
          handleClickOnMove(e, handleJackpotClick)
        }
        to={jackpotAction!}
        ref={ref}
        draggable={false}
      >
        <Box
          align="center"
          justify="around"
          className={styles.amusnetJpDesktop}
        >
          <Box direction="column">
            <AText
              breed="RU"
              color="txt_color_1"
              className={styles.amusnetMainJpTitle}
            >
              {t('web.games.widget.jackpot.amusnet')}
            </AText>
            <Box top="xs">
              <AmusnetJackpotItem
                key={`${jackpotIdentifier}_${mainAmusnetJpType}`}
                jackpotAmount={Number(mainAmusnetJp.currentWin)}
                jackpotIdentifier={jackpotIdentifier}
                currency={currency}
                levelIndex={0}
                isCentsHidden={true}
              />
            </Box>
          </Box>
          <Box
            gap="m"
            className={styles.providerJackpotItemsWrapper}
            direction="column"
            align="start"
            justify="center"
          >
            {providerLogo && providerColoredLogo && (
              <ProviderImage
                label={providerName}
                providerLogo={providerLogo}
                providerColoredLogo={providerColoredLogo}
                classNames={{
                  providerLogoClassName: styles.jackpotProviderImage
                }}
              />
            )}
            <Box align="start" justify="between">
              <Box className={styles.jpItemsWrapper}>
                {jackpotLevels.map(
                  (jackpotLvl, levelIndex) =>
                    Boolean(levelIndex) && (
                      <AmusnetJackpotItem
                        key={`${jackpotIdentifier}_${jackpotLvl.type}`}
                        jackpotAmount={Number(jackpotLvl.currentWin)}
                        jackpotIdentifier={jackpotIdentifier}
                        currency={currency}
                        levelIndex={levelIndex}
                        isCentsHidden={true}
                      />
                    )
                )}
              </Box>
            </Box>
          </Box>
          {showDesktopCarousel && (
            <JackpotGamesCarousel
              games={jpGames}
              casinoType={casinoType}
              setIsMove={setIsMove}
            />
          )}
        </Box>
      </LocalizedLink>
    );
  }

  return null;
};
