import { encodeObjToUriParam } from './index';

describe('encodeObjToUriParam', () => {
  it('encodes objects to an uri-safe string', () => {
    expect(encodeObjToUriParam({ id: 1 })).toBe(
      encodeURIComponent(btoa(JSON.stringify({ id: 1 })))
    );
  });

  it('returns null when encoding fails', () => {
    const errorSpy = jest.spyOn(console, 'error').mockImplementation();
    const circular: { self?: unknown } = {};
    circular.self = circular;

    expect(encodeObjToUriParam(circular)).toBeNull();
    expect(errorSpy).toHaveBeenCalledWith('Provided obj cannot be encoded.');
  });
});
