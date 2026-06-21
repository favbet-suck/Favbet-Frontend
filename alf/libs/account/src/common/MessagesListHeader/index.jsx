import { Box, Button, Checkbox } from '@alf/uikit';
import { DateSelect } from '@namespace/common';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

export const MessagesListHeader = ({
  place,
  selectedMessages = [],
  filter = {},
  onSelectAll = () => {},
  isSelectedAll = false,
  onDelete = () => {},
  onSetUnread = () => {},
  onFilterChange = () => {},
  messagesLength = 0,
  isCanUnRead = false,
  filterConfig = [],
  isOnlyFilter = false
}) => {
  const { dateOptionId } = filter;

  if (isOnlyFilter) {
    return (
      <DateSelect
        className={styles.dateSelect}
        label="messages.filter.dateRange"
        options={filterConfig}
        onChange={onFilterChange}
        value={dateOptionId}
        size="s"
        data-role={`${place}-header-filter`}
      />
    );
  }
  return (
    <Box
      data-role={place && `${place}-header-wrapper`}
      align="center"
      padding="s m"
      className={styles.container}
    >
      <Box className={styles.messagesFilterCheckbox}>
        <Checkbox
          data-role={place && `${place}-header-checkbox-all`}
          onChange={onSelectAll}
          checked={isSelectedAll}
          disabled={!messagesLength}
        />
      </Box>
      {isCanUnRead && (
        <Button
          data-role={place && `${place}-header-button-unread`}
          onClick={onSetUnread}
          className={styles.messagesFilterAction}
          disabled={!selectedMessages.some(({ read }) => read === 1)}
          size="s"
          intent="quaternary"
        >
          <Icon
            size="s"
            color="btn_quaternary_color_4"
            name="icons/general/action/move_to"
          />
        </Button>
      )}
      <Button
        data-role={place && `${place}-header-button-delete`}
        onClick={onDelete}
        className={styles.messagesFilterAction}
        disabled={selectedMessages.length === 0}
        size="s"
        intent="quaternary"
      >
        <Icon
          size="s"
          color="btn_quaternary_color_4"
          name="icons/general/action/delete"
        />
      </Button>
      <div className={styles.filter}>
        <DateSelect
          className={styles.dateSelect}
          options={filterConfig}
          onChange={onFilterChange}
          value={dateOptionId}
          size="xs"
          data-role={`${place}-header-filter`}
        />
      </div>
    </Box>
  );
};
