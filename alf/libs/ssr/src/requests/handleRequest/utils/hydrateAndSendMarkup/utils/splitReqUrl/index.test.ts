import { splitReqUrl } from './index';

describe('splitReqUrl', () => {
  test('should return the second segment as rootPath when URL has multiple segments', () => {
    expect(splitReqUrl('/en/casino/lobby')).toEqual({ rootPath: '/casino' });
  });

  test('should return rootPath as / when URL has only one segment', () => {
    expect(splitReqUrl('/en')).toEqual({ rootPath: '/' });
  });

  test('should return rootPath as / when URL is empty', () => {
    expect(splitReqUrl('')).toEqual({ rootPath: '/' });
  });

  test('should return rootPath as / when URL contains only a slash', () => {
    expect(splitReqUrl('/')).toEqual({ rootPath: '/' });
  });

  test('should ignore query parameters in the URL', () => {
    expect(splitReqUrl('/en/casino?query=1')).toEqual({ rootPath: '/casino' });
  });
});
