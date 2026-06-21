import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Box } from '../../components/Box';
import { Button } from '../../components/Button';
import { TextArea } from '../../components/Textarea';
import parseColors from '../../utils/parseColors';

import styles from './index.module.css';

const ParseColorsComponent = () => {
  const [value, setValue] = useState('');
  const [parsed, setParsed] = useState('');

  const handleParse = () => {
    const colors = parseColors(value);
    setParsed(colors);

    const dummy = document.createElement('textarea');
    document.body.appendChild(dummy);
    dummy.value = colors;
    dummy.select();
    document.execCommand('copy');
    document.body.removeChild(dummy);
  };
  return (
    <Box direction="column">
      <TextArea
        size="m"
        rows={5}
        value={value}
        wrapperClassName={styles.parseTextArea}
        onChange={(e) => setValue(e.target.value)}
      />
      <Box top="m">
        <Button onClick={handleParse}>Parse and copy to Clipboard</Button>
      </Box>
      <Box top="m" style={{ whiteSpace: 'pre-line' }}>
        {parsed}
      </Box>
    </Box>
  );
};

const meta: Meta<typeof ParseColorsComponent> = {
  title: 'Design System 2.0 / Other / Parse Colors',
  component: ParseColorsComponent,
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj<typeof ParseColorsComponent>;

export const Default: Story = {
  render: () => <ParseColorsComponent />
};
