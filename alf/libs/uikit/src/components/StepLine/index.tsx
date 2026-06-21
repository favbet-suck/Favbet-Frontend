import { FC, Fragment } from 'react';
import clsx from 'clsx';
import { Icon } from '@namespace/icons2';
import { AText } from '../AText';
import { Box } from '../Box';

import styles from './index.module.css';

interface Step {
  type: string;
  config?: {
    title?: string;
  };
  'data-role'?: string;
}

interface StepLineProps {
  steps?: Step[];
  activeStep?: number;
  classNames?: {
    containerClassName?: string;
    itemClassName?: string;
    connectorClassName?: string;
  };
}

export const StepLine: FC<StepLineProps> = ({
  steps = [],
  classNames = {},
  activeStep = 1
}) => {
  const {
    containerClassName = '',
    itemClassName = '',
    connectorClassName = ''
  } = classNames;

  return (
    <Box className={containerClassName}>
      {steps.map(
        ({ type, config = {}, 'data-role': dataRole = 'step' }, index) => {
          const isFinishedStep = index + 1 < activeStep;
          const isActiveStep = index + 1 === activeStep;
          const { title = '' } = config;

          return (
            <Fragment key={type}>
              <Box
                direction="column"
                align="center"
                className={clsx(styles.stepContainer, itemClassName)}
                data-role={dataRole && `${dataRole}-${index + 1}-container`}
              >
                <Box
                  align="center"
                  justify="center"
                  data-role={`${dataRole}-step-${isActiveStep ? '-active' : ''}${isFinishedStep ? '-finished' : ''}`}
                  className={clsx([
                    styles.step,
                    isFinishedStep && styles.finishedStep,
                    isActiveStep && styles.activeStep
                  ])}
                >
                  {isFinishedStep ? (
                    <Icon
                      size="s"
                      name="icons/general/nav/arrow-checked"
                      color="bg_color_7"
                    />
                  ) : (
                    <AText
                      breed="R"
                      size="xl"
                      color={isActiveStep ? 'txt_color_1' : 'txt_color_2'}
                    >
                      {index + 1}
                    </AText>
                  )}
                </Box>
                {title && (
                  <AText
                    breed="R"
                    size="m"
                    color="txt_color_3"
                    align="center"
                    className={styles.title}
                  >
                    {title}
                  </AText>
                )}
              </Box>
              {index !== steps.length - 1 && (
                <div className={clsx([styles.connector, connectorClassName])} />
              )}
            </Fragment>
          );
        }
      )}
    </Box>
  );
};
