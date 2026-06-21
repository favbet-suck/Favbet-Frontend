import { useHead } from '@namespace/common';
import { getCanonicalCasinoUrl } from '../../components/GamePlay/utils/getCanonicalCasinoUrl';

type GameCanonicalHeadProps = {
  enableCanonicalRedirect?: boolean;
};

export const GameCanonicalHead = ({
  enableCanonicalRedirect
}: GameCanonicalHeadProps) => {
  useHead(
    enableCanonicalRedirect
      ? {
          link: [{ rel: 'canonical', href: getCanonicalCasinoUrl() }]
        }
      : null
  );

  return null;
};
