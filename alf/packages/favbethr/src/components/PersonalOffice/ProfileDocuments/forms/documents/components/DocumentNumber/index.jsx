import { useFormContext } from 'react-hook-form';
import { InputField } from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { getDocumentsValidation } from '../../documentsVerificationMap';

const DocumentNumber = ({ name, rules = {}, ...props }) => {
  const { t } = useI18n();
  const { getValues } = useFormContext();

  return (
    <InputField
      name={name}
      rules={{
        ...rules,
        validate: (value) => {
          const { regex, message } = getDocumentsValidation(getValues(), t);
          return regex.test(value) ? true : message;
        }
      }}
      {...props}
    />
  );
};

export default DocumentNumber;
