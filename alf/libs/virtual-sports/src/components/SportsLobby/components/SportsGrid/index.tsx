import { FC } from 'react';
import { isEmpty } from 'lodash-es';
import { Box } from '@alf/uikit';
import { VsGameType } from '../../../../types';
import SkeletSportItem from '../SkeletSportItem';
import SportsGridItem from '../SportsGridItem';

import styles from './index.module.css';

interface IProps {
  sports: VsGameType[];
  isLoaded: boolean;
}

const SportsGrid: FC<IProps> = ({ sports = [], isLoaded }) => {
  if (isLoaded && isEmpty(sports)) {
    return null;
  }

  return (
    <Box className={styles.sportsGrid} justify="center">
      {!isEmpty(sports)
        ? sports.map((item) => (
            <SportsGridItem key={item.categoryId} category={item} />
          ))
        : Array(12)
            .fill(1)
            .map((_, index) => (
              // eslint-disable-next-line react/no-array-index-key
              <Box key={index} className={styles.skeletonWrapper}>
                <SkeletSportItem className={styles.skeletonShow} />
              </Box>
            ))}
    </Box>
  );
};

export default SportsGrid;
