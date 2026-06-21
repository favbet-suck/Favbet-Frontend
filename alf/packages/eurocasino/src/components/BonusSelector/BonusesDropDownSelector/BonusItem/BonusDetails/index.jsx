import { useRef, useState } from 'react';
import clsx from 'clsx';
import { AText, Box, Overlay } from '@alf/uikit';
import { useFixScroll } from '@namespace/common';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

const DetailsModal = ({ bonus, onClose }) => {
  const containerRef = useRef(null);

  useFixScroll('BonusDetails', containerRef, true);

  return (
    <Overlay
      classNames={{
        wrapperClass: styles.overlay,
        contentClass: styles.overlayContent
      }}
      onClick={onClose}
    >
      <Box
        className={styles.modal}
        direction="column"
        onClick={(e) => e.stopPropagation()}
        ref={containerRef}
      >
        <Box
          padding="s m"
          align="center"
          justify="between"
          className={styles.header}
          gap="s"
        >
          <AText size="l" breed="B" color="po_subheader_txt_color_1">
            {bonus.bonusName}
          </AText>
          <Box>
            <Icon
              size="s"
              name="icons/general/action/close"
              color="btn_close_dark_color"
              onClick={onClose}
              className={styles.closeIcon}
            />
          </Box>
        </Box>

        <Box
          justify="center"
          align="center"
          padding="m ms ms ms"
          direction="column"
          className={styles.content}
        >
          {bonus?.bonusDetailsList?.map((detail) => (
            <Box className={styles.detailsRow} key={detail.key || detail.name}>
              <AText
                breed="R"
                size="l"
                color="po_txt_color_3"
                className={styles.detailsRowName}
              >
                {detail.name}
              </AText>
              <AText breed="B" size="l" color="po_txt_color_4">
                {detail.value}
              </AText>
            </Box>
          ))}
        </Box>
      </Box>
    </Overlay>
  );
};

export const BonusDetails = ({ bonus, isDisabled, hasError }) => {
  const [isModalShown, setIsModalShown] = useState(false);

  const handleToggleModalVisibility = () => {
    setIsModalShown((prev) => !prev);
  };

  const onIconClickHandler = (e) => {
    e.stopPropagation();

    handleToggleModalVisibility();
  };

  return (
    <>
      <Box
        className={clsx(styles.toggleButtonWrapper, {
          [styles.iconError]: isDisabled || hasError
        })}
        onClick={onIconClickHandler}
      >
        <Icon size="m" name="icons/general/state/info" color="txt_color_3" />
      </Box>
      {isModalShown && (
        <DetailsModal bonus={bonus} onClose={handleToggleModalVisibility} />
      )}
    </>
  );
};
