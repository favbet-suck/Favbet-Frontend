import { ReactElement } from 'react';
import { Box } from '@alf/uikit';
import { Icon } from '@namespace/icons2';

export const IconWrapperDefault = ({
  index
}: {
  index: number;
}): ReactElement => {
  return (
    <Box padding="0 xs" right="xs" data-role={`reg-rules-icon-${index}`}>
      <Icon
        data-role="rules-list-invalid"
        color="state_info"
        name="icons/general/state/notverified"
        style={{
          width: 4,
          height: 'auto'
        }}
      />
    </Box>
  );
};
