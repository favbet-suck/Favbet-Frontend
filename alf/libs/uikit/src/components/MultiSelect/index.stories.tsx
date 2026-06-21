import { FC, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { AText } from '../AText';
import { Box } from '../Box';
import { MultiSelect } from '.';

const meta: Meta<typeof MultiSelect> = {
  title: 'Design System 2.0 / MultiSelect',
  component: MultiSelect,
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj<typeof MultiSelect>;

const translations: Record<string, string> = {
  'uikit.multiSelect.content.selectAll': 'Select All'
};
const translate = (x: string): string => translations[x] ?? x;

type Option = {
  value: string;
  title: string;
};

const options: Option[] = [
  { value: '1', title: 'Value 1' },
  { value: '2', title: 'Value 2' },
  { value: '3', title: 'Value 3' },
  { value: '4', title: 'Value 4' },
  { value: '5', title: 'Value 5' },
  { value: '6', title: 'Value 6' },
  { value: '7', title: 'Value 7' },
  { value: '8', title: 'Value 8' },
  { value: '9', title: 'Value 9' },
  { value: '10', title: 'Value 10' }
];

const commonProps = {
  t: translate,
  options,
  isDesktop: true
};

const OptionsComponent: FC = () => {
  const [selected, setSelected] = useState<string[]>([]);

  return (
    <Box direction="column" gap="m" style={{ width: 200 }}>
      <MultiSelect
        {...commonProps}
        value={selected}
        onChange={(e) => setSelected(e.value)}
      />
      <Box>{`Selected values: ${selected}`}</Box>
    </Box>
  );
};

const DefaultComponent: FC = () => {
  const [selected, setSelected] = useState<string[]>(['1', '4', '7']);

  return (
    <Box direction="column" gap="m" style={{ width: 200 }}>
      <MultiSelect
        {...commonProps}
        value={selected}
        onChange={(e) => setSelected(e.value)}
      />
      <Box>{`Selected values: ${selected}`}</Box>
    </Box>
  );
};

const DefaultDisabledComponent: FC = () => {
  const [selected, setSelected] = useState<string[]>(['1', '4', '7']);

  return (
    <Box direction="column" gap="m" style={{ width: 200 }}>
      <MultiSelect
        {...commonProps}
        value={selected}
        disabled={true}
        onChange={(e) => setSelected(e.value)}
      />
      <Box>{`Selected values: ${selected}`}</Box>
    </Box>
  );
};

const TitleComponent: FC = () => {
  const [selected, setSelected] = useState<string[]>([]);

  return (
    <MultiSelect
      {...commonProps}
      value={selected}
      onChange={(e) => setSelected(e.value)}
      title="Values selected"
    />
  );
};

const PlaceholderComponent: FC = () => {
  const [selected, setSelected] = useState<string[]>([]);

  return (
    <MultiSelect
      {...commonProps}
      value={selected}
      onChange={(e) => setSelected(e.value)}
      placeholder="Please, select value(s)"
    />
  );
};

const KindsComponent: FC = () => {
  const [selected, setSelected] = useState<string[]>([]);

  return (
    <Box direction="column" gap="m">
      <MultiSelect
        {...commonProps}
        value={selected}
        onChange={(e) => setSelected(e.value)}
        kind="count"
      />
    </Box>
  );
};

const SizesComponent: FC = () => {
  const [selected, setSelected] = useState<string[]>([]);

  return (
    <Box gap="m">
      <MultiSelect
        {...commonProps}
        value={selected}
        onChange={(e) => setSelected(e.value)}
        size="xs"
      />
      <MultiSelect
        {...commonProps}
        value={selected}
        onChange={(e) => setSelected(e.value)}
        size="s"
      />
      <MultiSelect
        {...commonProps}
        value={selected}
        onChange={(e) => setSelected(e.value)}
        size="m"
      />
    </Box>
  );
};

const IntentsComponent: FC = () => {
  const [selected, setSelected] = useState<string[]>([]);

  return (
    <Box gap="m">
      <MultiSelect
        {...commonProps}
        value={selected}
        onChange={(e) => setSelected(e.value)}
        intent="default"
      />
      <MultiSelect
        {...commonProps}
        value={selected}
        onChange={(e) => setSelected(e.value)}
        intent="success"
      />
      <MultiSelect
        {...commonProps}
        value={selected}
        onChange={(e) => setSelected(e.value)}
        intent="error"
      />
    </Box>
  );
};

type CustomTriggerProps = {
  value: string[];
};

const CustomTriggerComponent: FC<CustomTriggerProps> = ({ value }) => (
  <AText transform="uppercase">{value.join(', ')}</AText>
);

const CustomTriggerStoryComponent: FC = () => {
  const [selected, setSelected] = useState<string[]>([]);

  return (
    <Box gap="m">
      <MultiSelect
        {...commonProps}
        value={selected}
        onChange={(e) => setSelected(e.value)}
        customTrigger={<CustomTriggerComponent value={selected} />}
      />
    </Box>
  );
};

const TranslationComponent: FC = () => {
  const [selected, setSelected] = useState<string[]>([]);

  return (
    <Box gap="m">
      <MultiSelect
        {...commonProps}
        value={selected}
        onChange={(e) => setSelected(e.value)}
      />
    </Box>
  );
};

export const Options: Story = {
  render: () => <OptionsComponent />
};

export const Default: Story = {
  render: () => <DefaultComponent />
};

export const DefaultDisabled: Story = {
  render: () => <DefaultDisabledComponent />
};

export const Title: Story = {
  render: () => <TitleComponent />
};

export const Placeholder: Story = {
  render: () => <PlaceholderComponent />
};

export const Kinds: Story = {
  render: () => <KindsComponent />
};

export const Sizes: Story = {
  render: () => <SizesComponent />
};

export const Intents: Story = {
  render: () => <IntentsComponent />
};

export const CustomTriggerStory: Story = {
  render: () => <CustomTriggerStoryComponent />
};

export const Translation: Story = {
  render: () => <TranslationComponent />
};
