import { Box } from '@alf/uikit';
import { Icon } from '@namespace/icons2';

export const IconWrapperSuccess = ({ index }: { index: number }) => {
  return (
    <Box padding="0" right="xs" data-role={`reg-rules-icon-${index}`}>
      <Icon
        data-role="rules-list-valid"
        color="state_success"
        name="icons/general/action/done"
        style={{
          width: 12,
          height: 'auto'
        }}
      />
    </Box>
  );
};
