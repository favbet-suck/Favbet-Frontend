import { fetchInCorsMode } from './fetchInCorsMode';
import { makeFetch } from './makeFetch';

jest.mock('./makeFetch');

describe('fetchInCorsMode', () => {
  it('calls makeFetch in CORS mode', () => {
    const method = 'GET';
    const args = [
      '/accounting/api/services_limits',
      { headers: { 'Content-Type': 'application/json' } }
    ];

    fetchInCorsMode(
      method,
      args as [string, { headers: Record<string, unknown> }]
    );

    // eslint-disable-next-line no-sparse-arrays
    expect(makeFetch).toHaveBeenCalledWith(method, [...args, , , 'cors']);
  });
});
