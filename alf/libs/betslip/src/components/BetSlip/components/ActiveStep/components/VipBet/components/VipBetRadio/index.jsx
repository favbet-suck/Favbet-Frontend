import { AText, Box, Radio } from '@alf/uikit';

import styles from './index.module.css';

const VipBetRadio = ({
  value,
  type,
  onChange,
  labelTitle,
  labelSubTitle,
  name = 'type'
}) => (
  <Radio
    classNames={{
      wrapperClassName: styles.radioWrapper
    }}
    name={name}
    value={value}
    checked={type === value}
    onChange={onChange}
    label={
      <Box direction="column">
        <AText
          size="s"
          breed="R"
          className={`${styles.labelTitle} ${
            type === value ? styles.activeLabel : ''
          }`}
        >
          {labelTitle}
        </AText>
        <AText
          size="xs"
          breed="R"
          className={`${styles.labelTitle} ${
            type === value ? styles.activeLabel : ''
          }`}
        >
          {labelSubTitle}
        </AText>
      </Box>
    }
  />
);

export default VipBetRadio;
