import { Box, Button } from '@alf/uikit';
import type { ShowMoreProps } from '../../types';

export const ShowMore = ({
  onClick,
  label,
  processing,
  'data-role': dataRole,
  className = '',
  ...props
}: ShowMoreProps) => (
  <Box justify="center">
    <Button
      data-role={dataRole}
      onClick={onClick}
      size="m"
      actionType="color3"
      intent="quaternary"
      processing={processing}
      className={className}
      {...props}
    >
      {label}
    </Button>
  </Box>
);
