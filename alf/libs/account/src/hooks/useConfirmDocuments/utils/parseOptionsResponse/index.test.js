import { DOCUMENT_TYPES, DOCUMENT_TYPES_MAP } from '../../../../constants';
import parseOptions from './index';

describe('account/useConfirmDocuments/parseOptionsResponse', () => {
  it('pass valid "type" and "items"', () => {
    const type = DOCUMENT_TYPES.PASSPORT;
    const options = [
      {
        type: DOCUMENT_TYPES_MAP[DOCUMENT_TYPES.PASSPORT],
        verification_methods: ['kycaid']
      }
    ];
    const result = parseOptions(options, type);
    const expected = ['EXTERNAL'];

    expect(result).toStrictEqual(expected);
  });
});
