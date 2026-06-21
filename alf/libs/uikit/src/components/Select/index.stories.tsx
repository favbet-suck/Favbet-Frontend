import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Flag } from '@namespace/icons2';
import { Box } from '../Box';
import { Select } from './index';

const meta: Meta<typeof Select> = {
  title: 'Design System 2.0 / Select',
  component: Select,
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj<typeof Select>;

const useGetControls = (
  initial: number
): [number, (e: { value: string }) => void] => {
  const [value, setValue] = useState(initial);

  return [
    value,
    (e) => {
      setValue(parseInt(e.value, 10));
    }
  ];
};

const options = [
  { value: 1, title: 'ValueValueValueValueValueValueValue 1' },
  { value: 2, title: 'ValueValueValueValueValueValueValue 2' },
  { value: 3, title: 'ValueValueValueValueValueValueValue 3' },
  { value: 4, title: 'ValueValueValueValueValueValueValue 4' },
  { value: 5, title: 'ValueValueValueValueValueValueValue 5' },
  { value: 6, title: 'ValueValueValueValueValueValueValue 6' },
  { value: 7, title: 'ValueValueValueValueValueValueValue 7' },
  { value: 8, title: 'ValueValueValueValueValueValueValue 8' },
  { value: 9, title: 'ValueValueValueValueValueValueValue 9' },
  { value: 10, title: 'ValueValueValueValueValueValueValue 10' }
];

const options2 = [
  { value: 1, title: 'Value 1' },
  { value: 2, title: 'Value 2' },
  { value: 3, title: 'Value 3' },
  { value: 4, title: 'Value 4' },
  { value: 5, title: 'Value 5' },
  { value: 6, title: 'Value 6' },
  { value: 7, title: 'Value 7' },
  { value: 8, title: 'Value 8' },
  { value: 9, title: 'Value 9' },
  { value: 10, title: 'Value 10' }
];

const optionsFlag = [
  {
    value: 1,
    title: 'Ukraine',
    iconElement: <Flag iso="UA" size="s" style={{ marginRight: 8 }} />
  },
  {
    value: 2,
    title: 'England',
    iconElement: <Flag iso="GB" size="s" style={{ marginRight: 8 }} />
  },
  {
    value: 3,
    title: 'America',
    iconElement: <Flag iso="US" size="s" style={{ marginRight: 8 }} />
  }
];

const DefaultComponent = () => {
  const [value1, onChange1] = useGetControls(1);
  const [value2, onChange2] = useGetControls(1);
  const [value3, onChange3] = useGetControls(1);
  return (
    <Box direction="column" style={{ height: 500 }}>
      <Box style={{ width: 200 }}>
        <Select
          options={options}
          placeholder="Empty"
          onChange={() => onChange1({ value: 'value' })}
          value={value1}
          isDesktop={true}
          size="xs"
        />
      </Box>
      <Box top="m" />
      <Box style={{ width: 200 }}>
        <Select
          options={options}
          placeholder="Empty"
          onChange={() => onChange2({ value: 'value' })}
          value={value2}
          isDesktop={true}
          size="s"
        />
      </Box>
      <Box top="m" />
      <Box style={{ width: 200 }}>
        <Select
          options={options}
          placeholder="Empty"
          onChange={() => onChange3({ value: 'value' })}
          value={value3}
          isDesktop={true}
          size="m"
        />
      </Box>
      <Box top="m" />
    </Box>
  );
};

const DefaultWithValueComponent = () => {
  const [value1, onChange1] = useGetControls(1);
  const [value2, onChange2] = useGetControls(1);
  const [value3, onChange3] = useGetControls(1);
  return (
    <Box direction="column" style={{ height: 500 }}>
      <Box style={{ width: 200 }}>
        <Select
          options={options2}
          placeholder="Empty"
          onChange={() => onChange1({ value: 'value' })}
          value={value1}
          isDesktop={true}
          size="xs"
        />
      </Box>
      <Box top="m" />
      <Box style={{ width: 300 }}>
        <Select
          options={options2}
          placeholder="Empty"
          onChange={() => onChange2({ value: 'value' })}
          value={value2}
          isDesktop={true}
          size="s"
        />
      </Box>
      <Box top="m" />
      <Box style={{ width: 400 }}>
        <Select
          options={options2}
          placeholder="Empty"
          onChange={() => onChange3({ value: 'value' })}
          value={value3}
          isDesktop={true}
          size="m"
        />
      </Box>
      <Box top="m" />
    </Box>
  );
};

const DefaultIconComponent = () => {
  const [value1, onChange1] = useGetControls(1);
  const [value2, onChange2] = useGetControls(1);
  const [value3, onChange3] = useGetControls(1);
  return (
    <Box direction="column" style={{ height: 500 }}>
      <Box style={{ width: 200 }}>
        <Select
          options={optionsFlag}
          placeholder="Empty"
          onChange={() => onChange1({ value: 'value' })}
          value={value1}
          isDesktop={true}
          size="xs"
        />
      </Box>
      <Box top="m" />
      <Box style={{ width: 300 }}>
        <Select
          options={optionsFlag}
          placeholder="Empty"
          onChange={() => onChange2({ value: 'value' })}
          value={value2}
          isDesktop={true}
          size="s"
        />
      </Box>
      <Box top="m" />
      <Box style={{ width: 400 }}>
        <Select
          options={optionsFlag}
          placeholder="Empty"
          onChange={() => onChange3({ value: 'value' })}
          value={value3}
          isDesktop={true}
          size="m"
        />
      </Box>
      <Box top="m" />
    </Box>
  );
};

const DefaultIconWithSearchComponent = () => {
  const [value1, onChange1] = useGetControls(1);
  const [value2, onChange2] = useGetControls(1);
  const [value3, onChange3] = useGetControls(1);
  return (
    <Box direction="column" style={{ height: 500 }}>
      <Box style={{ width: 200 }}>
        <Select
          options={optionsFlag}
          placeholder="Empty"
          onChange={() => onChange1({ value: 'value' })}
          value={value1}
          isDesktop={true}
          hasSearch={true}
          size="xs"
        />
      </Box>
      <Box top="m" />
      <Box style={{ width: 300 }}>
        <Select
          options={optionsFlag}
          placeholder="Empty"
          onChange={() => onChange2({ value: 'value' })}
          value={value2}
          isDesktop={true}
          hasSearch={true}
          size="s"
        />
      </Box>
      <Box top="m" />
      <Box style={{ width: 400 }}>
        <Select
          options={optionsFlag}
          placeholder="Empty"
          onChange={() => onChange3({ value: 'value' })}
          value={value3}
          isDesktop={true}
          hasSearch={true}
          size="m"
        />
      </Box>
      <Box top="m" />
    </Box>
  );
};

const DefaultWithValueDisabledComponent = () => (
  <Box direction="column" style={{ height: 500 }}>
    <Box style={{ width: 200 }}>
      <Select
        options={options}
        placeholder="Empty"
        value="Value"
        disabled={true}
        isDesktop={true}
        size="xs"
      />
    </Box>
    <Box top="m" />
    <Box style={{ width: 300 }}>
      <Select
        options={options}
        placeholder="Empty"
        value="Value"
        disabled={true}
        isDesktop={true}
        size="s"
      />
    </Box>
    <Box top="m" />
    <Box style={{ width: 400 }}>
      <Select
        options={options}
        placeholder="Empty"
        value="Value"
        disabled={true}
        isDesktop={true}
        size="m"
      />
    </Box>
    <Box top="m" />
  </Box>
);

const WithSearchComponent = () => (
  <Box direction="column" style={{ height: 500 }}>
    <Box style={{ width: 200 }}>
      <Select
        options={options}
        placeholder="Empty"
        hasSearch={true}
        isDesktop={true}
        size="xs"
      />
    </Box>
    <Box top="m" />
    <Box style={{ width: 300 }}>
      <Select
        options={options}
        placeholder="Empty"
        hasSearch={true}
        isDesktop={true}
        size="s"
      />
    </Box>
    <Box top="m" />
    <Box style={{ width: 400 }}>
      <Select
        options={options}
        placeholder="Empty"
        hasSearch={true}
        isDesktop={true}
        size="m"
      />
    </Box>
    <Box top="m" />
  </Box>
);

const DefaultIntentsComponent = () => (
  <Box direction="column" style={{ height: 500 }}>
    <Box style={{ width: 200 }}>
      <Select
        options={options}
        placeholder="Empty"
        intent="default"
        isDesktop={true}
        size="xs"
      />
    </Box>
    <Box top="m" />
    <Box style={{ width: 300 }}>
      <Select
        options={options}
        placeholder="Empty"
        intent="success"
        isDesktop={true}
        size="s"
      />
    </Box>
    <Box top="m" />
    <Box style={{ width: 400 }}>
      <Select
        options={options}
        placeholder="Empty"
        intent="error"
        isDesktop={true}
        size="m"
      />
    </Box>
    <Box top="m" />
  </Box>
);

const MobileComponent = () => {
  const [value1, onChange1] = useGetControls(1);
  const [value2, onChange2] = useGetControls(1);
  const [value3, onChange3] = useGetControls(1);
  return (
    <Box direction="column" style={{ height: 500 }}>
      <Box style={{ width: 200 }}>
        <Select
          options={options}
          placeholder="Empty"
          onChange={() => onChange1({ value: 'value' })}
          value={value1}
          isDesktop={false}
          size="xs"
        />
      </Box>
      <Box top="m" />
      <Box style={{ width: 300 }}>
        <Select
          options={options}
          placeholder="Empty"
          onChange={() => onChange2({ value: 'value' })}
          value={value2}
          isDesktop={false}
          size="s"
        />
      </Box>
      <Box top="m" />
      <Box style={{ width: 400 }}>
        <Select
          options={options}
          placeholder="Empty"
          onChange={() => onChange3({ value: 'value' })}
          value={value3}
          isDesktop={false}
          size="m"
        />
      </Box>
      <Box top="m" />
    </Box>
  );
};

export const Default: Story = {
  render: () => <DefaultComponent />
};

export const DefaultWithValue: Story = {
  render: () => <DefaultWithValueComponent />
};

export const DefaultIcon: Story = {
  render: () => <DefaultIconComponent />
};

export const DefaultIconWithSearch: Story = {
  render: () => <DefaultIconWithSearchComponent />
};

export const DefaultWithValueDisabled: Story = {
  render: () => <DefaultWithValueDisabledComponent />
};

export const WithSearch: Story = {
  render: () => <WithSearchComponent />
};

export const DefaultIntents: Story = {
  render: () => <DefaultIntentsComponent />
};

export const Mobile: Story = {
  render: () => <MobileComponent />
};
