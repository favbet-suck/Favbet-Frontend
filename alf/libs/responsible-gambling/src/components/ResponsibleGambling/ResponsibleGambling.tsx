import { FC, useEffect } from 'react';
import { Box } from '@alf/uikit';
import { PersonalOfficeWrapper } from '@namespace/account';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { useConfig, useResponsibleGamblingV2 } from '@namespace/cms';
import useGetLimits from '../../hooks/useGetLimits';
import { GamblingBlockType } from '../../types';
import GamblingBlock from './components/GamblingBlock';
import ResponsibleGamblingV2 from './components/ResponsibleGamblingV2';

interface IProps {
  id: string;
  blockClassNames?: {
    wrapperClassName?: string;
    titleClassName?: string;
  };
  customClassName?: string;
}

const ResponsibleGambling: FC<IProps> = ({
  id,
  customClassName = '',
  blockClassNames = {}
}) => {
  const { config } = useConfig(id);
  const {
    blocks = [],
    showResponsibleGamingLink = true,
    supportSection = []
  } = config;
  const logAmplitude = useLogAmplitude();
  const { isResponsibleGamblingV2 } = useResponsibleGamblingV2();

  const { fetchLimits } = useGetLimits();
  useEffect(() => {
    fetchLimits();
  }, [fetchLimits, isResponsibleGamblingV2]);

  useEffect(() => {
    logAmplitude({
      actionName: LOG_ACTIONS.RESPONSIBLE_GAMBLING_OPEN,
      attributes: { settings: 'main' }
    });
  }, []);

  return (
    <Box
      className={customClassName}
      component={PersonalOfficeWrapper}
      direction="column"
    >
      {isResponsibleGamblingV2 === true ? (
        <ResponsibleGamblingV2 />
      ) : (
        blocks.map((type: GamblingBlockType) => (
          <GamblingBlock
            type={type}
            key={type}
            classNames={blockClassNames}
            showResponsibleGamingLink={showResponsibleGamingLink}
            supportSection={supportSection}
          />
        ))
      )}
    </Box>
  );
};

export default ResponsibleGambling;
