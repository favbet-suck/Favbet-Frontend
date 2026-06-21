import { Box, Button } from '@mui/material';
import { PickersActionBarProps } from '@mui/x-date-pickers/PickersActionBar';
import { DateTime } from 'luxon';

export const PickersActionBar = (props: PickersActionBarProps) => {
  const {
    onAcceptHandler,
    onCancel,
    okLabel,
    cancelLabel,
    variant,
    ownerState,
    onAccept
  } = props as PickersActionBarProps & {
    okLabel?: string;
    cancelLabel?: string;
    variant?: 'dialog' | 'inline';
    ownerState?: { value: DateTime | null };
    onAcceptHandler?: (d: DateTime | null) => void;
  };

  const { value = null } = ownerState || {};

  if (variant === 'inline') {
    return null;
  }

  return (
    <Box
      display="flex"
      justifyContent="flex-end"
      padding="var(--date-picker-modal-calendar-buttons-padding, var(--b-spacing-s))"
      gap="var(--b-spacing-s)"
    >
      <Button variant="text" onClick={() => onCancel()}>
        {cancelLabel}
      </Button>
      <Button
        data-role="calendar-ok-btn"
        onClick={() => {
          if (onAcceptHandler) {
            onAcceptHandler(value);
          } else {
            onAccept();
          }
        }}
      >
        {okLabel}
      </Button>
    </Box>
  );
};
