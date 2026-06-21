import clsx from 'clsx';
import { AText, ATextBreedProps, ATextSizeProps } from '@alf/uikit';

import styles from './index.module.css';

type FormHeaderProps = {
  text: string;
  className?: string;
  color?: string;
  breed?: ATextBreedProps;
  size?: ATextSizeProps;
};

const FormHeader = ({
  text,
  className = '',
  color = 'po_txt_color_1',
  breed = 'R',
  size = 'm'
}: FormHeaderProps) => (
  <AText
    breed={breed}
    size={size}
    color={color}
    className={clsx(styles.title, className)}
  >
    {text}
  </AText>
);

export default FormHeader;
