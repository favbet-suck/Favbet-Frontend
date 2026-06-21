import { AText, Box } from '@alf/uikit';
import { getDurationFromMillis } from '@namespace/helpers';
import { useTimer } from './hooks/useTimer';

export { useTimer };

export const Timer = ({ onCancel, text, defaultValue }) => {
  const timer = useTimer({ defaultValue, onExpired: onCancel });

  return (
    <Box align="center" gap="xs">
      <AText align="center" color="txt_color_2">
        {text}
      </AText>

      <AText color="txt_color_2" size="m">
        {getDurationFromMillis(timer, 'mm:ss')}
      </AText>
    </Box>
  );
};
