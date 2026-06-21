import { parseOptionsResponse } from './parseOptionsResponse';

describe('parseOptionsResponse', () => {
  it('returns an empty array when options is empty', () => {
    const result = parseOptionsResponse([]);
    expect(result).toEqual([]);
  });

  it('returns filtered methods based on options', () => {
    const options = [
      {
        bank_id: true,
        diia: true,
        reverification_methods: [],
        type: 'id_card',
        verification_methods: []
      },
      {
        bank_id: true,
        diia: true,
        reverification_methods: [],
        type: 'passport',
        verification_methods: []
      }
    ];
    const expected = ['diia', 'bank_id'];

    const result = parseOptionsResponse(options);

    expect(result).toEqual(expected);
  });

  it('includes "make_photo" when kycaid is present in verification_methods', () => {
    const options = [
      {
        bank_id: true,
        diia: false,
        reverification_methods: [],
        type: 'id_card',
        verification_methods: ['kycaid', 'manual']
      },
      {
        bank_id: true,
        diia: false,
        reverification_methods: [],
        type: 'passport',
        verification_methods: ['kycaid', 'manual']
      }
    ];
    const expected = ['bank_id', 'make_photo'];

    const result = parseOptionsResponse(options);

    expect(result).toEqual(expected);
  });

  it('should not add "make_photo" method when verification_methods does not includes kycaid', () => {
    const options = [
      {
        bank_id: true,
        diia: true,
        reverification_methods: [],
        type: 'id_card',
        verification_methods: []
      },
      {
        bank_id: true,
        diia: true,
        reverification_methods: [],
        type: 'passport',
        verification_methods: []
      }
    ];
    const expected = ['diia', 'bank_id'];

    const result = parseOptionsResponse(options);

    expect(result).toEqual(expected);
  });

  it('returns an empty array when none of the methods are true', () => {
    const options = [
      {
        bank_id: false,
        diia: false,
        reverification_methods: [],
        type: 'id_card',
        verification_methods: []
      },
      {
        bank_id: false,
        diia: false,
        reverification_methods: [],
        type: 'passport',
        verification_methods: []
      }
    ];
    const expected = [];

    const result = parseOptionsResponse(options);

    expect(result).toEqual(expected);
  });

  it('works when both verification_methods and other methods are valid', () => {
    const options = [
      {
        bank_id: true,
        diia: true,
        reverification_methods: [],
        type: 'id_card',
        verification_methods: ['kycaid', 'manual']
      },
      {
        bank_id: true,
        diia: true,
        reverification_methods: [],
        type: 'passport',
        verification_methods: ['kycaid', 'manual']
      }
    ];
    const expected = ['diia', 'bank_id', 'make_photo'];

    const result = parseOptionsResponse(options);

    expect(result).toEqual(expected);
  });
});
