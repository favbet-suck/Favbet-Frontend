import { FC } from 'react';
import { AText } from '@alf/uikit';

import styles from './index.module.css';

type FormHeaderProps = {
  text: string;
};

const FormHeader: FC<FormHeaderProps> = ({ text }) => (
  <AText breed="R" size="m" color="po_txt_color_1" className={styles.title}>
    {text}
  </AText>
);

export default FormHeader;
