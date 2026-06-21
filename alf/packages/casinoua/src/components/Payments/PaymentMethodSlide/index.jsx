import { cloneElement, forwardRef, memo } from 'react';
import clsx from 'clsx';
import { BorderBottom, Box } from '@alf/uikit';

import styles from './index.module.css';

const PaymentMethodSlide = memo(
  forwardRef(
    (
      {
        serviceId,
        icon,
        name,
        isSelected,
        gap,
        children,
        paymentsLength = 3,
        onClick
      },
      ref
    ) => (
      <Box
        ref={ref}
        style={gap && { marginRight: gap }}
        key={serviceId}
        align="center"
        justify="center"
        direction="column"
        className={clsx([
          styles.methodSlide,
          paymentsLength <= 3 ? styles.methodSlide : styles.methodSlideWide
        ])}
        onClick={onClick}
      >
        {isSelected && <BorderBottom className={styles.methodSlideSelected} />}
        {cloneElement(children, {
          icon,
          name,
          serviceId,
          className: clsx([
            styles.slideIcon,
            isSelected && styles.slideIconActive
          ])
        })}
        {isSelected && <BorderBottom />}
      </Box>
    )
  )
);

export default PaymentMethodSlide;
