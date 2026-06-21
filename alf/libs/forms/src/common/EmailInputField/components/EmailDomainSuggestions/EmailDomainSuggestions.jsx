import { useMemo } from 'react';
import { Box, SelectContent } from '@alf/uikit';

export const EmailDomainSuggestions = ({
  options = [],
  onSelect = () => {},
  setIsOpen = () => {},
  size = 's'
}) => {
  const items = useMemo(
    () => (options || []).map((title) => ({ title, value: title })),
    [options]
  );

  return (
    <Box direction="column">
      <SelectContent
        options={items}
        onClick={(option) => onSelect(option.value)}
        size={size}
        setIsOpen={setIsOpen}
        selectedItem={-1}
        setSelectedItem={() => {}}
      />
    </Box>
  );
};
