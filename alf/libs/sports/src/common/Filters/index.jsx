import { isEmpty } from 'lodash-es';
import { Box } from '@alf/uikit';
import Date from './Date';
import OddsFilter from './OddsFilter';

import styles from './index.module.css';

const Filters = ({
  filterConfig = {},
  filterValue = {},
  onSetFilter,
  oddFormats = ['decimal'],
  isShowStartingSoon = false,
  isShowNextMorning = false,
  isShowAll = false,
  'data-role': dataRole
}) => (
  <Box align="center" justify="between">
    {!isEmpty(filterConfig) && (
      <Date
        filterConfig={filterConfig}
        isShowStartingSoon={isShowStartingSoon}
        isShowNextMorning={isShowNextMorning}
        filterValue={filterValue}
        className={styles.dayFilter}
        onSetFilter={onSetFilter}
        isShowAll={isShowAll}
        data-role={dataRole}
      />
    )}
    <OddsFilter oddFormats={oddFormats} />
  </Box>
);

export default Filters;
