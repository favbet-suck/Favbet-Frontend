import { FC, ReactElement } from 'react';
import { Accordion, AText, ATextSizeProps, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

interface WrapperProps {
  withAccordion?: boolean;
  classNames?: { [key: string]: string };
  textSize?: ATextSizeProps;
  children: ReactElement;
}

export const Wrapper: FC<WrapperProps> = ({
  withAccordion,
  classNames = {},
  textSize = 'm',
  children
}) => {
  const { t } = useI18n();

  const { containerClassName = '' } = classNames;

  return withAccordion ? (
    <Accordion
      data-role="tax-accordion"
      title={
        <AText
          breed="R"
          size={textSize}
          color="input_label_txt"
          data-role="tax-accordion-title"
        >
          {t('web.TaxInfo.label')}
        </AText>
      }
      withArrows={true}
      arrowsColor="input_label_txt"
      arrowsSize="xs"
      classNames={{
        headerClassName: styles.header,
        bodyClassName: styles.body,
        containerClassName: containerClassName || styles.container
      }}
    >
      <Box data-role="tax-accordion-content">{children}</Box>
    </Accordion>
  ) : (
    children
  );
};
