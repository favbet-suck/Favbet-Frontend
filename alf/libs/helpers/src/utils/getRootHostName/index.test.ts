import getRootHostName from './index';

const originalLocation = window.location;

beforeAll(() => {
  Object.defineProperty(window, 'location', {
    value: {
      hostname: 'www.example.com'
    },
    writable: true
  });
});

afterAll(() => {
  Object.defineProperty(window, 'location', {
    value: originalLocation
  });
});

describe('getRootHostName', () => {
  it('should remove "www." from the hostname', () => {
    const result = getRootHostName();
    expect(result).toBe('example.com');
  });

  it('should handle subdomains correctly', () => {
    global.window.location.hostname = 'prev.example.com';

    const result = getRootHostName();
    expect(result).toBe('example.com');
  });

  it('should handle other domains', () => {
    global.window.location.hostname = 'sub.example.com.ua';

    const result = getRootHostName();
    expect(result).toBe('sub.example.com.ua');
  });
});
