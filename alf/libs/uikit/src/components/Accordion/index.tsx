import { FC, ReactNode, useCallback, useState } from 'react';
import clsx from 'clsx';
import { isNil } from 'lodash-es';
import { Icon, IconSize } from '@namespace/icons2';
import { Box } from '../Box';
import { ICONS_LOCATIONS } from './constants';

import styles from './index.module.css';

export interface AccordionProps {
  children: ReactNode;
  middleContent?: ReactNode;
  'data-role'?: string;
  title?: ReactNode;
  classNames?: {
    containerClassName?: string;
    headerClassName?: string;
    openBodyClassName?: string;
    bodyClassName?: string;
    openAccordion?: string;
    iconWrapperClassName?: string;
    arrowsWrapperClassName?: string;
  };
  icon?: ReactNode;
  withArrows?: boolean;
  arrowDownName?: string;
  arrowUpName?: string;
  arrowsColor?: string;
  arrowsSize?: string;
  isOpenDefault?: boolean;
  isCollapsible?: boolean;
  arrowsLocation?: string;
  onToggle?: (isOpen: boolean) => void;
  isOpen?: boolean;
}

export const Accordion: FC<AccordionProps> = ({
  children,
  middleContent,
  'data-role': dataRole,
  title = '',
  classNames: {
    containerClassName = '',
    headerClassName = '',
    openBodyClassName = '',
    bodyClassName = '',
    openAccordion = '',
    iconWrapperClassName = '',
    arrowsWrapperClassName = ''
  } = {},
  icon = null,
  withArrows = false,
  arrowDownName = null,
  arrowUpName = null,
  arrowsColor = null,
  arrowsSize = null,
  isOpenDefault = false,
  isCollapsible = true,
  arrowsLocation = ICONS_LOCATIONS.END,
  onToggle,
  isOpen
}) => {
  const arrowsLocationStart = arrowsLocation === ICONS_LOCATIONS.START;
  const arrowsLocationEnd = arrowsLocation === ICONS_LOCATIONS.END;
  const isControlled = !isNil(isOpen);
  const [isOpenLocally, setIsOpenLocally] = useState(isOpenDefault);
  const actualIsOpen = isControlled ? isOpen : isOpenLocally;

  const toggleAccordion = useCallback(() => {
    if (!isCollapsible) {
      return;
    }

    if (onToggle) {
      onToggle(!actualIsOpen);
    }
    if (!isControlled) {
      setIsOpenLocally(!actualIsOpen);
    }
  }, [isCollapsible, actualIsOpen, onToggle, isControlled]);

  const arrows = (
    <Icon
      color={arrowsColor || 'line_txt_2'}
      size={(arrowsSize as IconSize) || 's'}
      data-role={`${actualIsOpen ? 'collapse' : 'expand'}-icon`}
      name={
        actualIsOpen
          ? arrowUpName || 'icons/general/nav/arrow-up'
          : arrowDownName || 'icons/general/nav/arrow-down'
      }
    />
  );

  const arrowsWrapper = withArrows && (
    <Box
      className={clsx(
        arrowsLocationStart ? styles.iconStart : styles.iconEnd,
        arrowsWrapperClassName
      )}
    >
      {arrows}
    </Box>
  );

  const iconWrapper = icon && (
    <Box className={clsx([styles.iconWrapper, iconWrapperClassName])}>
      {icon}
    </Box>
  );

  return (
    <Box
      direction="column"
      className={clsx([containerClassName, actualIsOpen && openBodyClassName])}
      data-role={dataRole && `${dataRole}-accordion-trigger`}
    >
      <Box
        data-role="accordion-handle"
        align="center"
        className={clsx([
          styles.header,
          headerClassName,
          isCollapsible && styles.collapsible,
          !actualIsOpen && openAccordion
        ])}
        onClick={toggleAccordion}
      >
        {arrowsLocationStart && arrowsWrapper}
        {iconWrapper}
        {title}
        {arrowsLocationEnd && arrowsWrapper}
      </Box>
      {middleContent}
      {actualIsOpen && (
        <Box
          data-role={dataRole && `${dataRole}-accordion-content`}
          className={clsx([
            styles.body,
            bodyClassName,
            actualIsOpen && styles.opened
          ])}
        >
          {children}
        </Box>
      )}
    </Box>
  );
};
