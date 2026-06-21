import { PrivateContentLoader } from '@namespace/user';
import { MODE } from '../../constants';
import FavoriteEvents from './FavoriteEvents';

import styles from './index.module.css';

const PreMatchFavoriteEvents = ({ id }) => (
  <PrivateContentLoader classNames={styles.userLoader}>
    <FavoriteEvents id={id} serviceId={MODE.PRE_MATCH} />
  </PrivateContentLoader>
);

export default PreMatchFavoriteEvents;
