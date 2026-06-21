import { ComponentProps, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { UploadFile } from './index';

import styles from './stories.module.css';

const meta: Meta<typeof UploadFile> = {
  title: 'Design System 2.0 / UploadFile',
  component: UploadFile,
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: { type: 'text' },
      description: 'Label text for the upload button'
    },
    maxCount: {
      control: { type: 'number', min: 1, max: 10 },
      description: 'Maximum number of files that can be uploaded'
    },
    overSizeLabel: {
      control: { type: 'text' },
      description: 'Label text shown when file size exceeds limit'
    },
    accept: {
      control: { type: 'object' },
      description: 'Array of accepted file formats'
    },
    filesList: {
      control: false
    },
    uploadButtonColor: {
      control: { type: 'text' }
    }
  },
  args: {
    label: 'selectFiles',
    maxCount: 5,
    overSizeLabel: 'overSize',
    accept: ['.JPEG', '.PNG', '.PDF']
  },
  parameters: {
    controls: {
      expanded: true
    }
  }
};

export default meta;
type Story = StoryObj<typeof UploadFile>;

const UploadFileWrapper = (args: ComponentProps<typeof UploadFile>) => {
  const [files, setFiles] = useState<File[]>([]);

  return (
    <div className={styles.uploadFileWrapper}>
      <UploadFile
        {...args}
        filesList={files}
        onChange={setFiles}
        classNames={{ containerClass: styles.containerClass }}
        name="upload"
      />
    </div>
  );
};

export const Files: Story = {
  render: (args) => <UploadFileWrapper {...args} />
};
