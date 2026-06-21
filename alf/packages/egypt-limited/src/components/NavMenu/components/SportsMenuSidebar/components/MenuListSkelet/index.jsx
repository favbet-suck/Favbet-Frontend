import { Box } from '@alf/uikit';
import { Skelet } from '../../../../common/Skelet';

export const MenuListSkelet = () => {
  return (
    <Box direction="column" gap="xs">
      {Array(20)
        .fill(1)
        .map((_, key) => (
          <Skelet key={`skelet_${key + 1}`} />
        ))}
    </Box>
  );
};
