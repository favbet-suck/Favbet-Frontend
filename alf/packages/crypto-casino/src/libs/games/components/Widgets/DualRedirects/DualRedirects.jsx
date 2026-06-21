import { Box } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { RedirectItem } from './components/RedirectItem';

import styles from './index.module.css';

const DualRedirects = () => {
  const { games, preMatchLobby } = useGeneralRoutes();

  const redirects = [
    { type: 'casino', route: games },
    { type: 'sports', route: preMatchLobby }
  ];

  return (
    <Box gap="m" className={styles.wrapper}>
      {redirects.map(({ type, route }) => (
        <RedirectItem key={type} type={type} route={route} />
      ))}
    </Box>
  );
};

export default DualRedirects;
