import { FieldValues, UseFormWatch } from 'react-hook-form';
import { useTrackForTermsFields } from '.';

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({
    t: (key: string) => key
  })
}));

describe('useTrackForTermsFields', () => {
  const setFormErrors = jest.fn();
  const setError = jest.fn();
  const getMockWatch = (
    values: Record<string, unknown>
  ): UseFormWatch<FieldValues> => {
    return ((field?: string | string[]) => {
      if (!field) {
        return values;
      }
      if (Array.isArray(field)) {
        return field.map((f) => values[f]);
      }
      return values[field];
    }) as UseFormWatch<FieldValues>;
  };

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('calls setFormErrors when one or more fields are unchecked', () => {
    const watch = getMockWatch({
      confirmAge21: true,
      confirmRulesAgreements: true,
      confirmProcessingPersonalData: false,
      receiveNotifications: true
    });

    global.renderHookWithProps({
      providers: [],
      getHook: () =>
        useTrackForTermsFields({
          watch,
          setFormErrors,
          setError
        })
    });

    const expected = {
      errors: [
        expect.objectContaining({
          key: 'globalError',
          message: 'validators.requiredValidator.mandatoryProof'
        })
      ],
      setError
    };

    expect(setFormErrors).toHaveBeenCalledWith(expected);
  });

  it('does not call setFormErrors when all fields are checked', () => {
    const watch = getMockWatch({
      confirmAge21: true,
      confirmRulesAgreements: true,
      confirmProcessingPersonalData: true,
      receiveNotifications: true
    });

    global.renderHookWithProps({
      providers: [],
      getHook: () =>
        useTrackForTermsFields({
          watch,
          setFormErrors,
          setError
        })
    });

    expect(setFormErrors).not.toHaveBeenCalled();
  });
});
