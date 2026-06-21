import { FC } from 'react';
import { AText, Box, Button } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import FormHeader from '../../../../common/FormHeader';

import styles from './index.module.css';

type CanceledLimitProps = {
  title: string;
  type: string;
  onEdit: () => void;
  className: string;
};

const CanceledLimit: FC<CanceledLimitProps> = ({
  title,
  type,
  onEdit,
  className = ''
}) => {
  const { t } = useI18n();

  return (
    <Box direction="column" className={`${styles.wrapper} ${className}`}>
      <FormHeader text={title} />
      <Box bottom="ms">
        <AText breed="B" size="l" color="po_txt_color_1">
          {t(`responsibleGambling.limits.${type}.canceled`)}
        </AText>
      </Box>
      <Button intent="primary" actionType="color1" size="l" onClick={onEdit}>
        {t('responsibleGambling.limits.form.edit')}
      </Button>
    </Box>
  );
};

export default CanceledLimit;
