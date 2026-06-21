/* eslint-disable react/no-unused-prop-types */
import { cloneElement, FC, forwardRef, memo, ReactElement } from 'react';
import { AText, Box } from '@alf/uikit';

import styles from './index.module.css';

interface PaymentMethodSlideProps {
  serviceId: string | number;
  icon?: string;
  name?: string;
  isSelected: boolean;
  paymentsLength?: number;
  gap?: string;
  children?: ReactElement;
  onClick?: () => void;
}

export const PaymentMethodSlide: FC<PaymentMethodSlideProps> = memo(
  forwardRef<HTMLElement, PaymentMethodSlideProps>(
    (
      { serviceId, icon, name, isSelected, gap, children, onClick = () => {} },
      ref
    ) => {
      return (
        <Box
          ref={ref}
          style={gap ? { marginRight: gap } : {}}
          key={serviceId}
          align="center"
          justify="end"
          direction="column"
          className={`${styles.methodSlide} ${
            isSelected ? styles.methodSlideSelected : ''
          }`}
          onClick={onClick}
          data-role="slide"
        >
          {children &&
            cloneElement(
              children as ReactElement<{
                icon: unknown;
                name: unknown;
                serviceId: unknown;
              }>,
              { icon, name, serviceId }
            )}
          <AText
            breed="R"
            align="center"
            size="m"
            className={styles.paymentMethodName}
            color={isSelected ? 'po_txt_color_1' : 'po_txt_color_3'}
          >
            {name}
          </AText>
        </Box>
      );
    }
  )
);
