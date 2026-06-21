import {
  ChangeEvent,
  ComponentProps,
  Dispatch,
  SetStateAction,
  useState
} from 'react';
import type { ArgTypes, Meta, StoryObj } from '@storybook/react-webpack5';
import { Icon } from '@namespace/icons2';
import { Br, StorySmallContent } from '../../../helpers';
import { Input, InputProps } from './index';

const argTypes: Partial<ArgTypes<InputProps>> = {
  size: {
    control: { type: 'select' },
    options: ['s', 'm'],
    description: 'Controls the input dimensions and padding'
  },
  type: {
    control: { type: 'select' },
    options: ['text', 'password'],
    description: 'The type of input field'
  },
  intent: {
    control: { type: 'select' },
    options: ['default', 'error', 'success', 'ghost'],
    description: 'Defines the visual style and state of the input'
  },
  disabled: {
    control: { type: 'boolean' },
    description:
      'When true, prevents user interaction and applies disabled styling'
  },
  clearable: {
    control: { type: 'boolean' },
    description: 'When true, shows a clear button to reset the input value'
  },
  align: {
    control: { type: 'select' },
    options: ['left', 'right'],
    description: 'Controls the text alignment within the input'
  },
  mask: {
    control: { type: 'text' },
    description: 'Input mask pattern (e.g., "+380 99 999 9999")'
  },
  value: {
    control: { type: 'text' },
    description: 'The current value of the input'
  },
  placeholder: {
    control: { type: 'text' },
    description: 'Placeholder text shown when input is empty'
  },
  iconLeft: {
    control: { type: 'select' },
    options: [undefined, 'balance'],
    description: 'Icon to display on the left side of the input',
    mapping: {
      balance: <Icon fill="currentColor" name="icons/user_menu/balance" />
    }
  },
  icon: {
    control: { type: 'select' },
    options: [undefined, 'balance'],
    mapping: {
      balance: <Icon fill="currentColor" name="icons/user_menu/balance" />
    }
  },
  bottomElement: {
    control: false,
    description: 'Element to display at the bottom of the input'
  }
};

const meta: Meta<typeof Input> = {
  title: 'Design System 2.0 / Input',
  component: Input,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
A versatile input component that supports various styles, sizes, and states.

## Features
- Multiple sizes (s, m)
- Different intents (default, error, success, ghost)
- Icon support
- Clearable option
- Input masking
- Text alignment control
        `
      }
    },
    controls: {
      expanded: true
    }
  },
  argTypes
};

export default meta;
type Story = StoryObj<typeof Input>;

const useChange = <T extends string = string>(
  initial: T
): [
  T,
  (e: ChangeEvent<HTMLInputElement>) => void,
  Dispatch<SetStateAction<T>>
] => {
  const [value, setValue] = useState<T>(initial);

  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value as T);
  };

  return [value, onChange, setValue];
};

export const Default: Story = {
  render: (args) => <InputWithControlsComponent {...args} />,
  args: {
    size: 'm',
    type: 'text',
    intent: 'default',
    disabled: false,
    clearable: false,
    align: 'left',
    value: 'Input text',
    placeholder: 'Enter text...',
    iconLeft: undefined
  },
  name: 'Input'
};

const SizesComponent = () => {
  const [value, setValue] = useChange('Text s');
  const [value2, setValue2] = useChange('Text m');

  return (
    <StorySmallContent>
      <Input size="s" type="text" value={value} onChange={setValue} />
      <Br />
      <Input size="m" type="text" value={value2} onChange={setValue2} />
    </StorySmallContent>
  );
};

const PlaceholderComponent = () => {
  const [value, setValue] = useChange('');
  const [value2, setValue2] = useChange('');

  return (
    <StorySmallContent>
      <Input
        size="s"
        type="text"
        placeholder="Empty"
        value={value}
        onChange={setValue}
      />
      <Br />
      <Input
        size="m"
        type="text"
        placeholder="Empty"
        value={value2}
        onChange={setValue2}
      />
    </StorySmallContent>
  );
};

const DisabledComponent = () => (
  <StorySmallContent>
    <Input size="s" type="text" value="Text Disabled" />
    <Br />
    <Input size="m" type="text" value="Text Disabled" />
    <Br />
    <Input size="s" type="text" placeholder="Empty" />
    <Br />
    <Input size="m" type="text" placeholder="Empty" />
  </StorySmallContent>
);

const IntentsComponent = () => {
  const [value, setValue] = useChange('Intent Default');
  const [value2, setValue2] = useChange('Intent Error');
  const [value3, setValue3] = useChange('Intent Success');
  const [value4, setValue4] = useChange('Intent Default');
  const [value5, setValue5] = useChange('Intent Error');
  const [value6, setValue6] = useChange('Intent Success');
  const [value7, setValue7] = useChange('Intent Ghost');

  return (
    <StorySmallContent>
      <Input
        size="s"
        type="text"
        intent="default"
        value={value}
        onChange={setValue}
      />
      <Br />
      <Input
        size="s"
        type="text"
        intent="error"
        value={value2}
        onChange={setValue2}
      />
      <Br />
      <Input
        size="s"
        type="text"
        intent="success"
        value={value3}
        onChange={setValue3}
      />
      <Br />
      <Input
        size="m"
        type="text"
        intent="default"
        value={value4}
        onChange={setValue4}
      />
      <Br />
      <Input
        size="m"
        type="text"
        intent="error"
        value={value5}
        onChange={setValue5}
      />
      <Br />
      <Input
        size="m"
        type="text"
        intent="success"
        value={value6}
        onChange={setValue6}
      />
      <Br />
      <Input
        size="m"
        type="text"
        intent="ghost"
        value={value7}
        onChange={setValue7}
      />
    </StorySmallContent>
  );
};

const PasswordComponent = () => {
  const [value, setValue] = useChange('Password');
  const [value2, setValue2] = useChange('Password');

  return (
    <StorySmallContent>
      <Input size="s" type="password" value={value} onChange={setValue} />
      <Br />
      <Input size="m" type="password" value={value2} onChange={setValue2} />
    </StorySmallContent>
  );
};

const MaskComponent = () => {
  const [value, setValue] = useChange('Password');
  const [value2, setValue2] = useChange('Password');

  return (
    <StorySmallContent>
      <Input
        size="s"
        mask="+380 99 999 9999"
        value={value}
        onChange={setValue}
      />
      <Br />
      <Input
        size="m"
        mask="+380 99 999 9999"
        value={value2}
        onChange={setValue2}
      />
    </StorySmallContent>
  );
};

const ClearableComponent = () => {
  const [value, onChange, setValue] = useChange<string>('');
  const [value2, onChange2, setValue2] = useChange<string>('');

  const onClean = () => setValue('');
  const onClean2 = () => setValue2('');

  return (
    <StorySmallContent>
      <Input
        size="s"
        clearable={true}
        value={value}
        onChange={onChange}
        onClean={onClean}
      />
      <Br />
      <Input
        size="m"
        clearable={true}
        value={value2}
        onChange={onChange2}
        onClean={onClean2}
      />
    </StorySmallContent>
  );
};

const InputWithControlsComponent = ({
  value: initialValue = '',
  ...props
}: ComponentProps<typeof Input>) => {
  const [value, onChange] = useChange(initialValue);
  return (
    <StorySmallContent>
      <Input {...props} value={value} onChange={onChange} />
    </StorySmallContent>
  );
};

export const Sizes: Story = {
  render: () => <SizesComponent />
};

export const Placeholder: Story = {
  render: () => <PlaceholderComponent />
};

export const Disabled: Story = {
  render: () => <DisabledComponent />
};

export const Intents: Story = {
  render: () => <IntentsComponent />
};

export const Password: Story = {
  render: () => <PasswordComponent />
};

export const Mask: Story = {
  render: () => <MaskComponent />
};

export const Clearable: Story = {
  render: () => <ClearableComponent />
};

export const InputAlign = () => {
  const [value, onChange] = useChange('Align Left');
  const [value2, onChange2] = useChange('Align Right');
  const [value3, onChange3] = useChange('Align Left');
  const [value4, onChange4] = useChange('Align Right');

  return (
    <StorySmallContent>
      <Input
        size="s"
        clearable={true}
        align="left"
        value={value}
        onChange={onChange}
      />
      <Br />
      <Input
        size="s"
        clearable={true}
        align="right"
        value={value2}
        onChange={onChange2}
      />
      <Br />
      <Input
        size="m"
        clearable={true}
        align="left"
        value={value3}
        onChange={onChange3}
      />
      <Br />
      <Input
        size="m"
        clearable={true}
        align="right"
        value={value4}
        onChange={onChange4}
      />
    </StorySmallContent>
  );
};

export const InputWithIcon = () => {
  const [value, setValue] = useChange('Text');
  const [value2, setValue2] = useChange('Text');

  return (
    <StorySmallContent>
      <Input
        size="s"
        value={value}
        onChange={setValue}
        icon={<Icon fill="currentColor" name="icons/user_menu/balance" />}
      />
      <Br />
      <Input
        size="m"
        value={value2}
        onChange={setValue2}
        icon={<Icon fill="currentColor" name="icons/user_menu/balance" />}
      />
    </StorySmallContent>
  );
};
