import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

const handleIconError = (e) => {
  e.target.src = '/minio/currencies/default-icon.svg';
};

export const CurrencyTrigger = ({ selected, isOpen, onClick, triggerRef }) => {
  return (
    <Box
      ref={triggerRef}
      className={clsx(styles.trigger)}
      align="center"
      justify="between"
      onClick={onClick}
    >
      <Box align="center" gap="s" className={styles.triggerValue}>
        {selected && (
          <>
            <img
              className={styles.icon}
              src={
                selected.iconSrc ||
                `/minio/currencies/wallets/${selected.icon}.svg`
              }
              alt=""
              onError={handleIconError}
            />
            <AText color="po_txt_color_1">{selected.title}</AText>
            {selected.text && (
              <AText color="po_txt_color_3">{`(${selected.text})`}</AText>
            )}
          </>
        )}
      </Box>
      <Icon
        size="s"
        color="input_txt"
        name={`icons/general/${isOpen ? 'up' : 'down'}`}
      />
    </Box>
  );
};
