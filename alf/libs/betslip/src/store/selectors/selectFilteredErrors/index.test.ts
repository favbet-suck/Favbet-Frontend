import { BETSLIP_DUPLICATE_OUTCOME_ERROR } from '../../../constants';
import { selectFilteredErrors } from './index';

const outcomeId = 123;
const duplicateError = {
  c: BETSLIP_DUPLICATE_OUTCOME_ERROR,
  message: 'duplicate'
};
const otherError = { c: 999, message: 'other error' };

describe('selectFilteredErrors', () => {
  it('should return empty array when no errors exist for outcomeId', () => {
    const result = selectFilteredErrors(outcomeId)({});

    expect(result).toEqual([]);
  });

  it('should return errors that are not duplicate outcome errors', () => {
    const state = { errors: { [outcomeId]: [otherError] } };
    const result = selectFilteredErrors(outcomeId)(state);

    expect(result).toEqual([otherError]);
  });

  it('should filter out duplicate outcome errors', () => {
    const state = { errors: { [outcomeId]: [duplicateError, otherError] } };
    const result = selectFilteredErrors(outcomeId)(state);

    expect(result).toEqual([otherError]);
  });

  it('should return empty array when all errors are duplicate outcome errors', () => {
    const state = { errors: { [outcomeId]: [duplicateError] } };
    const result = selectFilteredErrors(outcomeId)(state);

    expect(result).toEqual([]);
  });

  it('should not filter errors from a different outcomeId', () => {
    const state = { errors: { 456: [otherError] } };
    const result = selectFilteredErrors(outcomeId)(state);

    expect(result).toEqual([]);
  });
});
