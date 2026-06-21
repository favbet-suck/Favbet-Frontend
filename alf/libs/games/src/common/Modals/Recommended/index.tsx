import { RefObject, useEffect, useMemo, useRef } from 'react';
import { shuffle } from 'lodash-es';
import { DateTime } from 'luxon';
import { AText, Box, Button, Overlay, useOnOnlyClickOutside } from '@alf/uikit';
import { useGetPlatform } from '@namespace/device';
import {
  removeSessionStorageItem,
  SESSION_STORAGE_KEYS,
  setSessionStorageValue
} from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useGameListCommonProps } from '../../../components/CasinoGamesSearch/useGameListCommonProps';
import {
  GamesControlsZustandProvider,
  useGamesControlsZustandCtxActions
} from '../../../gamesControlsStore';
import {
  useBlockPlayGameModal,
  useCasinoSettings,
  useFetchRecommendedGamesDataInLaunchedGame,
  useGetLobbyPageUrl
} from '../../../hooks';
import { usePreventScroll } from '../../../hooks/usePreventScroll';
import {
  gamesStoreActions,
  useIsFeedDataLoaded,
  useRecommendedGamesCategory
} from '../../../store';
import { CasinoTypeUnion, INormalizedGame } from '../../../types';
import { IGamesListProps } from '../../GamesList/types';
import RecommendedGamesList from './RecommendedGamesList';

import styles from './index.module.css';

type RecommendedModalProps = {
  onClose: () => void;
  onCloseNoRedirect: () => void;
  feedName: string;
  casinoType: CasinoTypeUnion;
  onDontShowButtonClick: () => void;
  game: INormalizedGame;
  resolverRef: RefObject<(() => void) | null>;
};

const { GET_RECOMMENDED_GAMES_LIST } = gamesStoreActions;

const RecommendedModal = ({
  onClose,
  onCloseNoRedirect,
  feedName,
  casinoType,
  onDontShowButtonClick,
  game,
  resolverRef
}: RecommendedModalProps) => {
  const { t } = useI18n();
  const { SET_GAMES_CONTROLS_STATE } = useGamesControlsZustandCtxActions();

  const isFeedLoaded = useIsFeedDataLoaded(feedName) ?? false;

  const gameCommonProps =
    useGameListCommonProps() as unknown as IGamesListProps;
  const lobbyPageUrl = useGetLobbyPageUrl(gameCommonProps.config?.casinoType);

  const {
    checkIfAvailableToPlayRealAndHandleBlockerModal,
    BlockGameModalNode,
    isOpen: isBlockGamePlayModalOpen
  } = useBlockPlayGameModal();

  const controls = useMemo(
    () => ({
      serviceURL: lobbyPageUrl,
      hasFavoriteButton: false,
      checkIfAvailableToPlayRealAndHandleBlockerModal
    }),
    [lobbyPageUrl, checkIfAvailableToPlayRealAndHandleBlockerModal]
  );

  useEffect(() => {
    SET_GAMES_CONTROLS_STATE(controls);
  }, [controls, SET_GAMES_CONTROLS_STATE]);

  const platform = useGetPlatform();
  const containerRef = useRef(null);

  const { suggesterServiceEntityName } = useCasinoSettings(casinoType);

  const gamesAmount = 4;

  const recommendedCategoryState = useFetchRecommendedGamesDataInLaunchedGame({
    feedName,
    suggesterServiceEntityName,
    gamesAmount,
    platform,
    game
  });

  useOnOnlyClickOutside((e) => {
    if (!isBlockGamePlayModalOpen) {
      e.preventDefault();
      e.stopPropagation();
      onClose();
    }
  }, containerRef);

  usePreventScroll(true);

  useEffect(() => {
    setSessionStorageValue(
      SESSION_STORAGE_KEYS.LAST_SHOWN_RECOMMENDED_MODAL_TIMESTAMP,
      DateTime.now()
    );

    if (isFeedLoaded) {
      GET_RECOMMENDED_GAMES_LIST(suggesterServiceEntityName);
    }
  }, []);

  const recommendedCategory = useRecommendedGamesCategory({
    feedName,
    suggesterServiceEntityName,
    showRecommendedCategory: true,
    maxGamesAmount: gamesAmount,
    isViewAllEnabled: false
  });

  const shuffledRecommendedCategory = useMemo(() => {
    if (
      !recommendedCategory ||
      (!recommendedCategory.categoryGames && !isFeedLoaded)
    ) {
      return recommendedCategory;
    }

    return {
      ...recommendedCategory,
      categoryGames: shuffle(recommendedCategory.categoryGames)
        .filter(({ gameId }: INormalizedGame) => {
          return gameId !== game.gameId;
        })
        .slice(0, gamesAmount)
    };
  }, [recommendedCategory, isFeedLoaded, gamesAmount, game]);

  if (
    recommendedCategoryState?.categoryGames?.length === 0 &&
    (!isFeedLoaded ||
      !recommendedCategory ||
      recommendedCategory?.categoryGames?.length === 0)
  ) {
    const resolve = () => {
      removeSessionStorageItem(
        SESSION_STORAGE_KEYS.LAST_SHOWN_RECOMMENDED_MODAL_TIMESTAMP
      );
      resolverRef.current?.();
    };

    if (isFeedLoaded && recommendedCategory === null) {
      resolve();
    } else if (
      !isFeedLoaded &&
      recommendedCategoryState?.categoryGames?.length === 0 &&
      !recommendedCategoryState?.isCategoryLoading
    ) {
      resolve();
    }

    return null;
  }

  return (
    <Overlay classNames={{ wrapperClass: styles.overlay }}>
      <Box
        data-role="recommended-modal"
        direction="column"
        justify="start"
        className={styles.modalWrapper}
        ref={containerRef}
      >
        <Box align="center" justify="between" className={styles.modalHeader}>
          <Box align="center">
            <AText
              bold={true}
              size="l"
              color="po_txt_color_2"
              className={styles.title}
            >
              {t('web.game.recommended.popup')}
            </AText>
          </Box>

          <Box data-role="recommended-modal-close-button" onClick={onClose}>
            <Icon
              size="s"
              color="po_txt_color_2"
              name="icons/general/action/close"
              className={styles.closeButton}
            />
          </Box>
        </Box>
        <Box className={styles.modalBody}>
          {BlockGameModalNode}
          <RecommendedGamesList
            recommendedCategory={
              isFeedLoaded
                ? shuffledRecommendedCategory
                : recommendedCategoryState
            }
            onCloseNoRedirect={onCloseNoRedirect}
          />
          <Box justify="center" className={styles.dontShowAgain}>
            <Button
              onClick={onDontShowButtonClick}
              intent="quaternary"
              className={styles.button}
            >
              <AText transform="initial" breed="B">
                {t('web.game.recommended.popup.dontshow')}
              </AText>
            </Button>
          </Box>
        </Box>
      </Box>
    </Overlay>
  );
};

const RecommendedModalWrappedWithProvider = (props: RecommendedModalProps) => (
  <GamesControlsZustandProvider>
    <RecommendedModal {...props} />
  </GamesControlsZustandProvider>
);

export default RecommendedModalWrappedWithProvider;
