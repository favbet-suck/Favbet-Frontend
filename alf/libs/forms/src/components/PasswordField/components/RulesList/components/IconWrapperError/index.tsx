import { Box } from '@alf/uikit';
import { Icon } from '@namespace/icons2';

export const IconWrapperError = ({ index }: { index: number }) => {
  return (
    <Box padding="0" right="xs" data-role={`reg-rules-icon-${index}`}>
      <Icon
        data-role="rules-list-invalid"
        color="txt_error"
        name="icons/general/action/close"
        style={{
          width: 12,
          height: 'auto'
        }}
      />
    </Box>
  );
};
