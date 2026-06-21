import { useParams } from 'react-router';
import { AText, Box, Button } from '@alf/uikit';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useSearchParams } from '@namespace/router';
import { useIsLoggedIn } from '@namespace/user/src/store';
import Controls from '../../../../../../common/Controls';
import FavoriteButton from '../../../../../../common/FavoriteButton';
import RecommendedModal from '../../../../../../common/Modals/Recommended';
import { useRecommendedModal } from '../../../../../../common/Modals/Recommended/useRecommendedModal';
import {
  CONTROL_MODE_TYPES,
  DEMO_MODE,
  REAL_MODE
} from '../../../../../../constants';
import {
  useCasinoSettings,
  useGetFeedName,
  useGetGameGoBack
} from '../../../../../../hooks';
import { useProvider } from '../../../../../../store';
import type { CasinoTypeUnion, INormalizedGame } from '../../../../../../types';

import styles from './index.module.css';

type Props = {
  game: INormalizedGame;
  onUnAuthorizedPlay?: () => void;
  onCancelUnAuthorizedPlay?: () => void;
  serviceURL: string;
  casinoType: CasinoTypeUnion;
  enterFullscreen: () => void;
  hasControls?: boolean;
};

const PlayHeader = ({
  game,
  onUnAuthorizedPlay,
  onCancelUnAuthorizedPlay,
  serviceURL,
  casinoType,
  enterFullscreen,
  hasControls
}: Props) => {
  const { name, supportDemo: hasDemoSupport, providerId } = game;
  const { isDesktop } = useDeviceStore();
  const isLoggedIn = useIsLoggedIn();
  const { t } = useI18n();
  const logAmplitude = useLogAmplitude();
  const { service } = useParams();
  const { serviceName } = useCasinoSettings(casinoType);
  const { playMode = DEMO_MODE, backTo = '' } = useSearchParams();
  const { serviceId: providerServiceId } = useProvider(providerId);
  const goBack = useGetGameGoBack(serviceURL, providerServiceId);
  const {
    showCasinoFullscreenButton = false,
    showRecommendedModal: cmsAllowsRecommendedModal = false
  }: {
    showCasinoFullscreenButton?: boolean;
    showRecommendedModal?: boolean;
  } = useOtherSettings() || {};
  const feedName = useGetFeedName(casinoType);

  const {
    show,
    isOpen,
    handleModalClose,
    handleDontShowAgain,
    onCloseNoRedirect,
    resolverRef
  } = useRecommendedModal();

  const handleBackClick = async () => {
    if (cmsAllowsRecommendedModal && isLoggedIn) {
      await show();
    }
    goBack();
  };

  const onExpandClick = () => {
    logAmplitude({
      actionName: LOG_ACTIONS.CASINO_GAME_EXPAND,
      attributes: {
        section_name: service || ''
      }
    });
    enterFullscreen();
  };

  return (
    <>
      <Box
        align="center"
        justify="between"
        className={styles.header}
        data-role="casino-play-header"
      >
        <Box align="center" data-role="casino-play-header-controls">
          <Icon
            name="icons/general/nav/back"
            color="txt_color_3"
            size="l"
            className={styles.backButton}
            onClick={handleBackClick}
            data-role="casino-play-header-back"
          />
          {hasDemoSupport && hasControls !== false && (
            <Controls
              onUnAuthorizedPlay={onUnAuthorizedPlay}
              onCancelUnAuthorizedPlay={onCancelUnAuthorizedPlay}
              game={game}
              classNames={{
                wrapper: styles.controls,
                control: styles.control,
                active: styles.active
              }}
              isDemoActive={playMode === DEMO_MODE}
              isRealActive={playMode === REAL_MODE}
              serviceName={serviceName}
              controlsMode={CONTROL_MODE_TYPES.LAUNCH}
              casinoType={casinoType}
              backTo={backTo}
              isGamesInfoPage={true}
            />
          )}
        </Box>
        <AText
          breed="BU"
          size={isDesktop ? 'xl' : 'l'}
          color="txt_color_3"
          className={styles.name}
          data-role="casino-play-game-name"
        >
          {name}
        </AText>
        <FavoriteButton
          casinoType={casinoType}
          label={isDesktop ? t('web.game_header.favourites.button') : ''}
          redirectToPlay={true}
          game={game}
          serviceURL={`/${service}`}
          className={styles.favoriteButton}
          iconSize="s"
          labelColor="btn_primary_txt_color_2"
          colorInactive="header_txt_2"
          favoriteIconName="icons/general/state/favorite-filled"
          buttonIntent="primary"
        />
        {showCasinoFullscreenButton && (
          <Button
            actionType="color3"
            intent="quaternary"
            size="s"
            className={styles.expandButton}
            iconLeft={<Icon size="s" name="icons/event/expand-video" />}
            onClick={onExpandClick}
            data-role="casino-play-full-screen-button"
          >
            {t('web.game_header.expand.button')}
          </Button>
        )}
      </Box>
      {cmsAllowsRecommendedModal && isOpen && (
        <RecommendedModal
          resolverRef={resolverRef}
          feedName={feedName}
          game={game}
          casinoType={casinoType}
          onClose={handleModalClose}
          onCloseNoRedirect={onCloseNoRedirect}
          onDontShowButtonClick={handleDontShowAgain}
        />
      )}
    </>
  );
};

export default PlayHeader;
