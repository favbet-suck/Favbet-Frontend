import { createValidationRules, FormValidationMap } from '@alf/validators';

type WithRulesProps = {
  props: {
    validationTypes: string[];
    [key: string]: unknown;
  };
};

const withRules =
  ({ formValidationMap }: { formValidationMap: FormValidationMap }) =>
  (i: WithRulesProps) => ({
    rules: createValidationRules(i.props.validationTypes, formValidationMap)
  });

export default withRules;
