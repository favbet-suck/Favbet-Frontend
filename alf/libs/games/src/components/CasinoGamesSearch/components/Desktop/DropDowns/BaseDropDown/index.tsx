import { memo, useState } from 'react';
import { AText, Box, Button } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

const BaseDropDown = ({
  name,
  children,
  onResetClick,
  onApplyClick,
  isFilterFilled = false,
  wasFilterChanged = false,
  selectedQuantity = 0,
  resetSelectedItems
}: {
  name: string;
  children: React.ReactNode;
  onResetClick: () => void;
  onApplyClick: () => void;
  isFilterFilled?: boolean;
  wasFilterChanged?: boolean;
  selectedQuantity?: number;
  resetSelectedItems: () => void;
}) => {
  const { t } = useI18n();

  const [isExpanded, setIsExpanded] = useState(false);

  const toggleDropDown = () => {
    setIsExpanded((prev) => !prev);
    resetSelectedItems();
  };

  const handleApply = () => {
    onApplyClick();
    toggleDropDown();
  };

  const DropDownHeader = () => (
    <Box
      className={styles.dropDownHeader}
      align="center"
      justify="between"
      onClick={toggleDropDown}
      data-role={`c-search-modal-dropdown-${name}-header`}
    >
      <AText
        bold={true}
        size="m"
        transform="uppercase"
        data-role="dropdown-header-name"
      >
        {t(`web.games.search.filters.${name}`)}
      </AText>
      <Box align="center">
        {isExpanded && (
          <AText
            className={styles.dropDownHeaderSelectedText}
            size="m"
            data-role="dropdown-selected-quantity"
          >
            {`${t('web.games.search.filters.selected')}: ${selectedQuantity}`}
          </AText>
        )}
        <Icon
          name={`icons/general/nav/arrow-${isExpanded ? 'up' : 'down'}`}
          size="m"
          color="po_txt_color_1"
          data-role="dropdown-collapse-icon"
        />
      </Box>
    </Box>
  );

  const DropDownFooter = () => (
    <>
      <AText
        className={styles.footerMessage}
        size="m"
        data-role="dropdown-footer-text"
      >
        {t(`web.games.search.filters.${name?.toLowerCase()}.notif`)}
      </AText>

      <Box
        className={styles.buttonsWrapper}
        align="center"
        justify="between"
        data-role="dropdownFooter_buttonsWrapper"
      >
        <Button
          intent="secondary"
          onClick={onResetClick}
          disabled={!isFilterFilled}
          className={styles.dropDownButton}
          data-role="reset-button"
        >
          {t('web.games.search.filters.reset')}
        </Button>
        <Button
          className={styles.dropDownButton}
          onClick={handleApply}
          disabled={wasFilterChanged}
          data-role="apply-button"
        >
          {t('web.games.search.filters.apply')}
        </Button>
      </Box>
    </>
  );

  return (
    <>
      <Box
        align="end"
        justify="between"
        className={styles.baseDropDownWrapper}
        data-role="base-dropdown-wrapper"
      >
        <DropDownHeader />
      </Box>
      {isExpanded && (
        <Box
          align="center"
          justify="start"
          direction="column"
          className={styles.expandedContentWrapper}
          data-role="base-dropdown--expanded-wrapper"
        >
          <DropDownHeader />
          <Box
            align="center"
            justify="between"
            direction="column"
            className={styles.expandedContent}
            data-role="base-dropdown-expanded"
          >
            <Box
              className={styles.content}
              direction="row"
              justify="between"
              data-role="base-dropdown-expanded-content-wrapper"
            >
              {children}
            </Box>
            <DropDownFooter />
          </Box>
        </Box>
      )}
    </>
  );
};

export default memo(BaseDropDown);
