import { memo, useState } from 'react';
import clsx from 'clsx';
import PropTypes from 'prop-types';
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
  resetSelectedItems,
  classNames = {}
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
        bold={!isExpanded}
        size="m"
        breed="BU"
        data-role="dropdown-header-name"
        color="txt_color_1"
        className={styles.dropDownHeaderTitle}
      >
        {t(`web.games.search.filters.${name}`)}
      </AText>
      <Box align="center">
        {isExpanded && (
          <AText
            className={styles.dropDownHeaderSelectedText}
            size="m"
            data-role="dropdown-selected-quantity"
            color="txt_color_1"
          >
            {`${t('web.games.search.filters.selected')}: ${selectedQuantity}`}
          </AText>
        )}
        <Icon
          name={`icons/general/nav/arrow-${isExpanded ? 'up' : 'down'}`}
          size="s"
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
        color="txt_color_1"
      >
        {t(`web.games.search.filters.${name?.toLowerCase()}.notif`)}
      </AText>

      <Box
        className={styles.buttonsWrapper}
        align="center"
        justify="between"
        data-role="dropdownFooter_buttonsWrapper"
        gap="m"
      >
        <Button
          intent="primary"
          actionType="color2"
          size="l"
          onClick={onResetClick}
          disabled={!isFilterFilled}
          className={styles.dropDownButton}
          data-role="reset-button"
        >
          {t('web.games.search.filters.reset')}
        </Button>
        <Button
          intent="primary"
          actionType="color1"
          size="l"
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
          className={clsx([
            styles.expandedContentWrapper,
            classNames?.expandedContentWrapper
          ])}
          data-role="base-dropdown--expanded-wrapper"
        >
          <DropDownHeader />
          <Box
            direction="column"
            className={styles.expandedContent}
            data-role="base-dropdown-expanded"
          >
            <Box className={styles.contentOverlay}>
              <Box
                className={styles.content}
                direction="column"
                justify="between"
                data-role="base-dropdown-expanded-content-wrapper"
              >
                {children}
              </Box>
            </Box>
            <DropDownFooter />
          </Box>
        </Box>
      )}
    </>
  );
};

BaseDropDown.propTypes = {
  name: PropTypes.string,
  children: PropTypes.node.isRequired,
  onResetClick: PropTypes.func,
  onApplyClick: PropTypes.func,
  resetSelectedItems: PropTypes.func,
  isFilterFilled: PropTypes.bool,
  wasFilterChanged: PropTypes.bool,
  selectedQuantity: PropTypes.number,
  classNames: PropTypes.object
};

export default memo(BaseDropDown);
