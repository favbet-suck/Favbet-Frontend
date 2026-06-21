import { useRef, useState } from 'react';
import clsx from 'clsx';
import { keyBy } from 'lodash-es';
import { Box, useOnClickOutside } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { BonusItem } from './components/BonusItem';
import { BonusPreview } from './components/BonusPreview';
import { noBonusChoice } from './constants';

import styles from './index.module.css';

export const BonusesDropDown = ({
  bonuses = [],
  activeBonusId,
  handleSelectBonus,
  isActive = true,
  affiliateId
}) => {
  const { t } = useI18n();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  const hasMultipleBonuses = bonuses.length > 1;

  const bonusesWithNoChoice = [...bonuses, noBonusChoice];

  const selectedBonus =
    keyBy(bonusesWithNoChoice, 'welcomePackId')[activeBonusId] || noBonusChoice;

  const toggleOpen = (e) => {
    e.stopPropagation();

    if (!isActive || !hasMultipleBonuses) {
      return;
    }

    setIsOpen((prev) => !prev);
  };

  const handleClose = () => setIsOpen(false);

  useOnClickOutside(handleClose, containerRef);

  const handleSelect = (bonus) => {
    handleSelectBonus(bonus.welcomePackId);
    handleClose();
  };

  return (
    <Box
      ref={containerRef}
      className={clsx(styles.wrapper, isOpen && styles.wrapperOpened)}
    >
      <Box
        className={clsx(styles.header, !isActive && styles.headerDisabled)}
        onClick={toggleOpen}
      >
        {selectedBonus && (
          <BonusPreview
            selectedBonus={selectedBonus}
            isOpen={isOpen}
            t={t}
            affiliateId={affiliateId}
          />
        )}

        {hasMultipleBonuses && isActive && (
          <Icon
            size="s"
            color="input_txt"
            className={clsx(styles.arrowIcon, isOpen && styles.arrowIconOpen)}
            name="icons/general/nav/right"
          />
        )}
      </Box>

      {hasMultipleBonuses && isOpen && (
        <Box className={styles.dropdown}>
          {bonusesWithNoChoice.map((bonus) => {
            const isCurrent =
              bonus.welcomePackId === selectedBonus?.welcomePackId;

            return (
              <BonusItem
                key={bonus.welcomePackId ?? 'no-bonus'}
                bonus={bonus}
                subtitle={t(bonus.webNameKey)}
                showMeta={bonus.welcomePackId}
                isChecked={isCurrent}
                affiliateId={affiliateId}
                onSelect={() => handleSelect(bonus)}
                t={t}
              />
            );
          })}
        </Box>
      )}
    </Box>
  );
};
