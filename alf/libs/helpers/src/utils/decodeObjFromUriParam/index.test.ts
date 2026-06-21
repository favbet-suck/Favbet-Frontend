import { decodeObjFromUriParam } from './index';

describe('decodeObjFromUriParam', () => {
  it('returns null for null input', () => {
    expect(decodeObjFromUriParam(null)).toBeNull();
  });

  it('decodes a previously encoded object payload', () => {
    const encoded = encodeURIComponent(btoa(JSON.stringify({ id: 1 })));

    expect(decodeObjFromUriParam(encoded)).toEqual({ id: 1 });
  });

  it('returns null for invalid payloads', () => {
    const errorSpy = jest.spyOn(console, 'error').mockImplementation();

    expect(decodeObjFromUriParam('not-valid')).toBeNull();
    expect(errorSpy).toHaveBeenCalledWith('Invalid encoded string.');
  });
});
