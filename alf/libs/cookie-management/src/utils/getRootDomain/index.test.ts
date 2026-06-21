import { getRootDomain } from './index';

describe('cookie-management/utils/getRootDomain', () => {
  const originalLocation = window.location;

  beforeEach(() => {
    Object.defineProperty(window, 'location', {
      value: {
        ...originalLocation,
        host: ''
      },
      writable: true
    });
  });

  afterEach(() => {
    Object.defineProperty(window, 'location', {
      value: originalLocation,
      writable: true
    });
  });

  it('should return "localhost" for localhost', () => {
    window.location.host = 'localhost';

    const result = getRootDomain();

    expect(result).toBe('localhost');
  });

  it('should return domain with dot prefix for simple domain', () => {
    window.location.host = 'example.com';

    const result = getRootDomain();

    expect(result).toBe('.example.com');
  });

  it('should handle empty host (edge case)', () => {
    window.location.host = '';

    const result = getRootDomain();

    expect(result).toBe('.');
  });
});
