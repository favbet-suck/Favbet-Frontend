import { useConfig } from '@namespace/cms';
import { CommonTopEventsMenu } from '../../common/CommonTopEventsMenu';
import { useLoadTopEvents } from './hooks/useLoadTopEvents';

const TopEventsMenu2 = ({ id }) => {
  const { config = {} } = useConfig(id);

  const { parsedPresets, topEventsLoading } = useLoadTopEvents({ config });

  return (
    <CommonTopEventsMenu
      isShowImages={true}
      presets={parsedPresets}
      topEventsLoading={topEventsLoading}
    />
  );
};

export default TopEventsMenu2;
