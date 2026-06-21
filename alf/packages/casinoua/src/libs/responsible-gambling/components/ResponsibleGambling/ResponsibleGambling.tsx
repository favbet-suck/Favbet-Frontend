import { FC } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { PersonalOfficeWrapper } from '@namespace/account';
import { useComponentConfig } from '@namespace/cms';
import GamblingBlock from './components/GamblingBlock';

import styles from './index.module.css';

type ResponsibleGamblingProps = {
  customClassName: string;
};

const ResponsibleGambling: FC<ResponsibleGamblingProps> = ({
  customClassName = ''
}) => {
  const { blocks } = useComponentConfig();

  return (
    <Box
      className={clsx(customClassName, styles.wrapper)}
      component={PersonalOfficeWrapper}
      direction="column"
    >
      {blocks.map((type: string) => (
        <GamblingBlock type={type} key={type} />
      ))}
    </Box>
  );
};

export default ResponsibleGambling;
