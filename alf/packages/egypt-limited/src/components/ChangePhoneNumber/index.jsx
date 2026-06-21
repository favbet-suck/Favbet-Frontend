import { ChangePhoneNumber as CoreChangePhoneNumber } from '@namespace/account';
import { FORM_COMPONENTS_TYPES } from '@namespace/forms';
import { ProfileInfoMessage } from '../ProfileInfoMessage';

import styles from './index.module.css';

const ChangePhoneNumber = ({ id }) => {
  return (
    <CoreChangePhoneNumber
      id={id}
      phoneButtonProps={{ intent: 'primary', actionType: 'color2' }}
      componentsMap={{
        [FORM_COMPONENTS_TYPES.INFO_MESSAGE]: ProfileInfoMessage
      }}
      helpTextProps={{
        textWithDurationProps: {
          infoCounterColor: 'input_help_txt'
        }
      }}
      classNames={{
        wrapperClassName: styles.wrapper,
        contentClassName: styles.content,
        phoneButtonClassName: styles.phoneButton
      }}
    />
  );
};

export default ChangePhoneNumber;
