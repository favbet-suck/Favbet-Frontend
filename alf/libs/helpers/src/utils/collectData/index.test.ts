import {
  collectedSocketData,
  collectRestData,
  collectSocketData
} from './index';

const URL_1 = '/service/lineout/live/count/';
const RESULT_1 = { live_count: 86 };

const URL_2 = '/service/lineout/frontend_api2/';
const RESULT_2 = {
  id: 16,
  jsonrpc: '2.0',
  result: {
    hash: [{ operator_hash: '588040' }]
  }
};

const wsUrl = 'ws://localhost:3000/socket';
const wsData = {
  cid: '63d39417-f96c-4428-928d-8e8374352a69',
  data: {
    betslip: {
      action: 'sync',
      action_candidate: [],
      action_time: null,
      bet: 0,
      bet_ispaid: false,
      bet_result: null,
      bet_rsum_out: 0,
      bet_sum_in: 0
    }
  },
  ok: true
};
const api2method = 'frontend/partner_config/get';
const data =
  '{"/service/lineout/frontend_api2":{"frontend/partner_config/get":{"id":16,"jsonrpc":"2.0","result":{"hash":[{"operator_hash":"588040"}]}}}}';

describe('helpers/utils/collectData', () => {
  test(`collectRestData, return collected data, if url !== '/service/lineout/frontend_api2'`, () => {
    expect(localStorage.collectedRestData).toBe(undefined);
    collectRestData(URL_1, RESULT_1);
    expect(localStorage.collectedRestData).toBe(
      '{"/service/lineout/frontend_api2":{},"/service/lineout/live/count":{"live_count":86}}'
    );
    localStorage.collectedRestData = undefined;
  });

  test(`collectRestData, return collected data, if url === '/service/lineout/frontend_api2'`, () => {
    expect(localStorage.collectedRestData).toBe(undefined);
    collectRestData(URL_2, RESULT_2, api2method);
    expect(localStorage.collectedRestData).toBe(data);
    localStorage.collectedRestData = undefined;
  });

  it('collectSocketData, return collected data', () => {
    expect(localStorage.collectedData).toBe(undefined);
    collectSocketData(wsUrl, wsData);

    expect(collectedSocketData).toEqual({
      '/bullet': [],
      '/socket': [
        {
          cid: '63d39417-f96c-4428-928d-8e8374352a69',
          data: {
            betslip: {
              action: 'sync',
              action_candidate: [],
              action_time: null,
              bet: 0,
              bet_ispaid: false,
              bet_result: null,
              bet_rsum_out: 0,
              bet_sum_in: 0
            }
          },
          ok: true
        }
      ]
    });
    localStorage.collectedData = undefined;
  });
});
