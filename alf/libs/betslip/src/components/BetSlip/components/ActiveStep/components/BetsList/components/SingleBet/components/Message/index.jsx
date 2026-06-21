import { prop } from 'ramda';
import { AText, Box } from '@alf/uikit';
import { Icon } from '@namespace/icons2';
import { useFilteredErrors } from '../../../../../../../../../../store';
import { getMessageType } from './utils';

import styles from './index.module.css';

const icons = {
  success: 'success',
  error: 'error',
  info: 'info'
};

const Message = ({
  type = 'error',
  message,
  className = '',
  'data-role': dataRole
}) => (
  <Box
    data-role={dataRole && `message-${dataRole}`}
    align="center"
    className={`${styles.wrapper} ${styles[type]} ${className}`}
  >
    <Icon
      name={`icons/general/alert/${icons[type]}`}
      size="xs"
      className={styles.icon}
      color="betslip_txt_color_3"
    />
    <AText size="s" color="betslip_txt_color_3">
      {message}
    </AText>
  </Box>
);

export const Messages = ({ outcomeId, className, ...rest }) => {
  const filteredErrors = useFilteredErrors(outcomeId);

  const errorCodes = filteredErrors.map(prop('c'));
  const error = filteredErrors.map(prop('m')).join('. ');
  const type = getMessageType(errorCodes);

  if (!error) {
    return null;
  }

  return (
    <Message type={type} message={error} className={className} {...rest} />
  );
};
