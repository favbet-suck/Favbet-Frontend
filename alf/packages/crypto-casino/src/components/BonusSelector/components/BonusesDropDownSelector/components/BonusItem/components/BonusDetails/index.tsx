import { useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AText, Box, useOnClickOutside } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { type BonusDropdownItemType, type BonusType } from '../../../../types';
import { isDefaultBonus } from '../../../../utils';
import { BonusLabel } from '../BonusLabel';

import styles from './index.module.css';

type DetailsModalProps = {
  bonus: BonusType;
  ref: React.RefObject<HTMLDivElement | null>;
  onClose: () => void;
};

const DetailsModal = ({ bonus, ref, onClose }: DetailsModalProps) => {
  const { t } = useI18n();

  return (
    <Box className={styles.detailsModal} onClick={(e) => e.stopPropagation()}>
      <Box className={styles.modalContent} ref={ref}>
        <Box align="center" justify="between" padding="0 0 0 ms">
          <AText breed="B" size="l">
            {bonus.title}
          </AText>
          <Box className={styles.modalClose} onClick={onClose}>
            <Icon
              name="icons/general/action/close"
              size="s"
              color="btn_primary_txt_color_2"
            />
          </Box>
        </Box>
        {bonus.details.map((detail) =>
          detail.isDisplay ? (
            <Box className={styles.detailsRow} key={detail.key || detail.name}>
              <AText breed="R" size="l" color="state_info">
                {detail.name}
              </AText>
              <AText breed="R" size="l" color="input_txt">
                {detail.value}
              </AText>
            </Box>
          ) : null
        )}
        {bonus.labels && (
          <Box className={styles.detailsRow}>
            <AText breed="R" size="l" color="state_info">
              {t('web.personaloffice.bonuses.bet.type')}
            </AText>
            <BonusLabel bonus={bonus} />
          </Box>
        )}
      </Box>
    </Box>
  );
};

type BonusDetailsProps = {
  bonus: BonusDropdownItemType;
};

export const BonusDetails = ({ bonus }: BonusDetailsProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isModalShown, setIsModalShown] = useState(false);

  const modalParent = useMemo(
    () => document.getElementById('page-in-modal-content'),
    []
  );

  const handleToggleModalVisibility = () => {
    setIsModalShown((prev) => !prev);
  };

  const onIconClickHandler = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();

    handleToggleModalVisibility();
  };

  useOnClickOutside(handleToggleModalVisibility, containerRef);

  if (isDefaultBonus(bonus)) {
    return null;
  }

  return (
    <>
      <Box className={styles.toggleButtonWrapper} onClick={onIconClickHandler}>
        <Icon size="m" name="icons/general/state/info" color="txt_color_7" />
      </Box>
      {modalParent &&
        isModalShown &&
        createPortal(
          <DetailsModal
            ref={containerRef}
            bonus={bonus}
            onClose={handleToggleModalVisibility}
          />,
          modalParent
        )}
    </>
  );
};
