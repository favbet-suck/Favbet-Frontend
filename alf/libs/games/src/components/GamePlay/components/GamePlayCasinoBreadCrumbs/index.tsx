import { Box } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { CasinoBreadCrumbs } from '../../../../common/CasinoBreadCrumbs';
import { DEMO_MODE } from '../../../../constants';
import { useGetGameGoBackPath, useGetLobbyPageUrl } from '../../../../hooks';
import { useProvider } from '../../../../store';
import { CasinoTypeUnion } from '../../../../types';

import styles from './index.module.css';

export const GamePlayCasinoBreadCrumbs = ({
  playMode,
  casinoType,
  provider,
  gameName = ''
}: {
  playMode: string;
  casinoType: CasinoTypeUnion;
  provider: string;
  gameName?: string;
}) => {
  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
  const { isDesktop } = useDeviceStore();
  const providerData = useProvider(provider);

  const { gameGoBackPath } = useGetGameGoBackPath(lobbyPageUrl);

  const providerPageBaseUrl = `${lobbyPageUrl}/${providerData.providerId}/all`;

  const linkToProviderPage = gameGoBackPath.includes(providerPageBaseUrl)
    ? gameGoBackPath
    : providerPageBaseUrl;

  return (
    <Box className={styles.casinoBreadCrumbsContainer}>
      {(isDesktop && playMode === DEMO_MODE) || !isDesktop ? (
        <CasinoBreadCrumbs
          casinoType={casinoType}
          customCrumbs={[
            {
              label: providerData.providerName,
              path: linkToProviderPage
            },
            {
              label: gameName
            }
          ]}
        />
      ) : null}
    </Box>
  );
};
