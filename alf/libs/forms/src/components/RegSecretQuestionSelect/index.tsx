import { ComponentProps, useMemo } from 'react';
import { useReferenceStore } from '@namespace/common/src/store/reference';
import { useI18n } from '@namespace/i18n';
import SelectField from '../../common/SelectField';

const RegSecretQuestionSelect = (props: ComponentProps<typeof SelectField>) => {
  const { t } = useI18n();
  const secretQuestions = useReferenceStore('secretQuestions');

  const secretQuestionsOptions = useMemo(() => {
    const values = Object.values(secretQuestions);

    return values.map((question) => ({
      name: t(
        `register.secretQuestions.${String(question).toLowerCase().replace(/\W/g, '')}`
      ),
      value: question
    }));
  }, [secretQuestions, t]);

  return (
    <SelectField
      options={secretQuestionsOptions}
      renderContentInPortal={true}
      {...props}
    />
  );
};

export default RegSecretQuestionSelect;
