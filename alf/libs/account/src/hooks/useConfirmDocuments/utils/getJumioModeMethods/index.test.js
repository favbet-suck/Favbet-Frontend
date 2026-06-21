import { EXTERNAL, INTERNAL } from '../../constants';
import getJumioModeMethods from './index';

describe('account/useConfirmDocuments/getJumioModeMethods', () => {
  it('pass UA & Passport', () => {
    const passport = 1;
    const ukraine = 'UA';
    const result = getJumioModeMethods(passport, ukraine);
    const expected = [INTERNAL];

    expect(result).toStrictEqual(expected);
  });

  it('pass UA & ID-Card', () => {
    const idCard = 3;
    const ukraine = 'UA';
    const result = getJumioModeMethods(idCard, ukraine);
    const expected = [EXTERNAL, INTERNAL];

    expect(result).toStrictEqual(expected);
  });

  it('pass not UA & Passport', () => {
    const passport = 1;
    const ukraine = 'TD';
    const result = getJumioModeMethods(passport, ukraine);
    const expected = [INTERNAL];

    expect(result).toStrictEqual(expected);
  });

  it('pass not UA & ID-Card', () => {
    const idCard = 3;
    const ukraine = 'TD';
    const result = getJumioModeMethods(idCard, ukraine);
    const expected = [INTERNAL];

    expect(result).toStrictEqual(expected);
  });
});
