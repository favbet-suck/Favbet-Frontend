// TODO user tests
it.todo('user actions tests dummy');

// import { logAction } from '@namespace/analytics';
// import { socketSend } from '@namespace/socket';
// import {
//   changeUser,
//   checkIsVideoAvailable,
//   createBankAccount,
//   deleteBankAccount,
//   getBankAccounts,
//   loginUser,
//   logoutUser,
//   setUserNotifications,
//   updateBankAccount,
//   updatePhone,
//   updateUser,
//   uploadDocuments
// } from '../api';
// import { actions } from '../index';
// import { types } from './reducers';
//
// jest.mock('@namespace/common', () => ({
//   lazyComponent: jest.fn()
// }));
//
// jest.mock('@namespace/socket', () => ({
//   socketSend: jest.fn()
// }));
//
// jest.mock('../api', () => ({
//   changeActiveWallet: jest.fn(),
//   changeUser: jest.fn(),
//   checkIsVideoAvailable: jest.fn(),
//   createBankAccount: jest.fn(),
//   deleteBankAccount: jest.fn(),
//   getBankAccounts: jest.fn(),
//   loginUser: jest.fn(),
//   logoutUser: jest.fn(),
//   setUserNotifications: jest.fn(),
//   updateBankAccount: jest.fn(),
//   updatePhone: jest.fn(),
//   updateUser: jest.fn(),
//   uploadDocuments: jest.fn(),
//   getInboxCounter: jest.fn()
// }));
//
// jest.mock('@namespace/responsible-gambling', () => ({
//   getLimits: jest.fn()
// }));
//
// jest.mock('@namespace/bonuses', () => ({
//   getAccountingBonusesCount: jest.fn(),
//   getBsBonusesCount: jest.fn(),
//   BONUS_STATE_TYPES: {},
//   ACCOUNTING_BONUS_TYPES: {
//     ALL: 'All',
//     REAL_MONEY: 'RealMoney',
//     FREE_SPIN: 'FreeSpin',
//     RISK_FREE: 'RiskFree'
//   },
//   OTHER_BONUS_TYPES: {},
//   bonusesActions: {}
// }));
//
// jest.mock('@namespace/analytics', () => ({
//   logAction: jest.fn(),
//   LOG_ACTIONS: {
//     SWITCH_SETTINGS: 'SWITCH_SETTINGS'
//   }
// }));
//
// const mockDispatch = jest.fn();
// const phone = 380665454545;
// const mockUserData = {
//   firstName: 'Mock',
//   middleName: 'Mock',
//   lastName: 'Mock',
//   sex: 'male',
//   countryId: 1,
//   birthday: '21-01-1990',
//   secretQuestion: { value: 'Question' },
//   secretQuestionAnswer: 'Answer'
// };
//
// const action = (type, data, ...restData) =>
//   actions[type](mockDispatch)(data, ...restData);
//
// describe('user/src/actions', () => {
//   it('SET_COUNTERS', async () => {
//     const payload = 100;
//
//     await action(types.SET_COUNTERS, payload);
//
//     const expectedParams = {
//       type: types.SET_COUNTERS,
//       payload: {
//         messagesCount: payload
//       }
//     };
//
//     expect(mockDispatch).toHaveBeenNthCalledWith(1, expectedParams);
//   });
//
//   it('UPDATE_PHONE', async () => {
//     updatePhone.mockImplementationOnce(() => Promise.resolve(true));
//     const userId = 1;
//     await action(types.UPDATE_PHONE, { phone, userId });
//     expect(updatePhone).toHaveBeenCalledTimes(1);
//     expect(mockDispatch).toHaveBeenCalledWith({
//       type: types.SET_PHONE,
//       payload: phone
//     });
//   });
//
//   it('UPDATE_USER without error', async () => {
//     updateUser.mockImplementationOnce(() => Promise.resolve({}));
//     await action(types.UPDATE_USER, mockUserData);
//     expect(updateUser).toHaveBeenCalledTimes(1);
//     expect(mockDispatch).toHaveBeenCalledTimes(1);
//   });
//
//   it('UPDATE_USER with error', async () => {
//     updateUser.mockImplementationOnce(() => Promise.resolve({ error_code: 1 }));
//     await action(types.UPDATE_USER, mockUserData);
//     expect(updateUser).toHaveBeenCalledTimes(1);
//     expect(mockDispatch).toHaveBeenCalledTimes(0);
//   });
//
//   it('UPDATE_NOTIFICATIONS', async () => {
//     const notifications = ['test'];
//     setUserNotifications.mockImplementationOnce(() => Promise.resolve(true));
//     await action(types.UPDATE_NOTIFICATIONS, notifications);
//     expect(setUserNotifications).toHaveBeenCalledTimes(1);
//     expect(mockDispatch).toHaveBeenCalledWith({
//       type: types.SET_NOTIFICATIONS,
//       payload: notifications
//     });
//   });
//
//   it('CHECK_IS_VIDEO_AVAILABLE yes', async () => {
//     const userId = 1;
//     checkIsVideoAvailable.mockImplementationOnce(() => Promise.resolve('yes'));
//     const result = await action(types.CHECK_IS_VIDEO_AVAILABLE, userId);
//     expect(checkIsVideoAvailable).toHaveBeenCalledTimes(1);
//     expect(result).toEqual(true);
//   });
//
//   it('CHECK_IS_VIDEO_AVAILABLE no', async () => {
//     const userId = 1;
//     checkIsVideoAvailable.mockImplementationOnce(() => Promise.resolve('no'));
//     const result = await action(types.CHECK_IS_VIDEO_AVAILABLE, userId);
//     expect(checkIsVideoAvailable).toHaveBeenCalledTimes(1);
//     expect(result).toEqual(false);
//   });
//
//   it('FETCH_LOGIN', async () => {
//     const data = {
//       username: 'test',
//       password: 'test',
//       captcha: 'abc'
//     };
//     loginUser.mockImplementationOnce(() => Promise.resolve('no'));
//     await action(types.FETCH_LOGIN, data);
//     expect(loginUser).toHaveBeenLastCalledWith({
//       captcha: 'abc',
//       password: 'test',
//       type: 'email',
//       username: 'test'
//     });
//   });
//
//   it.skip('FETCH_USER_DATA', async () => {
//     // @TODO return after crypto BE stable
//     const msg = { data: { test: true }, ok: true };
//     socketSend.mockReturnValueOnce(Promise.resolve(msg));
//
//     await action(types.FETCH_USER_DATA);
//     expect(mockDispatch).toHaveBeenCalledWith({
//       type: types.SET_USER,
//       payload: msg.data
//     });
//   });
//
//   it('FETCH_LOGOUT', async () => {
//     const id = 1;
//     logoutUser.mockImplementationOnce(() => Promise.resolve(true));
//     await action(types.FETCH_LOGOUT, id);
//     expect(logoutUser).toHaveBeenCalledWith(id);
//   });
//
//   it('GET_BANK_ACCOUNTS', async () => {
//     const accounts = [1];
//     getBankAccounts.mockImplementationOnce(() => Promise.resolve(accounts));
//     await action(types.GET_BANK_ACCOUNTS);
//     expect(mockDispatch).toHaveBeenCalledWith({
//       type: types.SET_BANK_ACCOUNTS,
//       payload: { accounts }
//     });
//   });
//
//   it('CREATE_BANK_ACCOUNT', async () => {
//     createBankAccount.mockImplementationOnce((data) => Promise.resolve(data));
//     await action(types.CREATE_BANK_ACCOUNT);
//     expect(createBankAccount).toHaveBeenCalledTimes(1);
//   });
//
//   it('DELETE_BANK_ACCOUNT', async () => {
//     deleteBankAccount.mockImplementationOnce((data) => Promise.resolve(data));
//     await action(types.DELETE_BANK_ACCOUNT);
//     expect(deleteBankAccount).toHaveBeenCalledTimes(1);
//   });
//
//   it('UPDATE_BANK_ACCOUNT', async () => {
//     updateBankAccount.mockImplementationOnce((data) => Promise.resolve(data));
//     await action(types.UPDATE_BANK_ACCOUNT);
//     expect(updateBankAccount).toHaveBeenCalledTimes(1);
//   });
//
//   it('UPLOAD_DOCUMENTS', async () => {
//     const files = 'fileData';
//     uploadDocuments.mockImplementationOnce(() => Promise.resolve(true));
//     const result = await action(types.UPLOAD_DOCUMENTS, files);
//     expect(result).toEqual(true);
//   });
//
//   it('CHANGE_USER', async () => {
//     changeUser.mockImplementationOnce((data) => Promise.resolve(data));
//     await action(types.CHANGE_USER);
//     expect(changeUser).toHaveBeenCalledTimes(1);
//   });
//
//   it('SHOW_QUICK_DEPOSIT', async () => {
//     const status = 'inProgress';
//     await action(types.SHOW_QUICK_DEPOSIT, status);
//     expect(mockDispatch).toHaveBeenCalledWith({
//       type: types.SET_QUICK_DEPOSIT,
//       payload: status
//     });
//   });
//
//   it('CHANGE_LINE_VIEW', async () => {
//     const localName = 'test';
//     const value = 'test';
//     logAction.mockImplementationOnce(() => Promise.resolve(true));
//     await action(types.CHANGE_LINE_VIEW, localName, value);
//     expect(logAction).toHaveBeenCalledTimes(1);
//     expect(mockDispatch).toHaveBeenCalledWith({
//       type: types.SET_LINE_VIEW,
//       payload: value
//     });
//   });
//
//   // it('PHONE_VERIFY', async () => {
//   //   const requestParams = { phoneNumber: 'test' };
//   //   await action(types.PHONE_VERIFY, requestParams);
//   //   expect(mockDispatch).toHaveBeenCalledTimes(0);
//   // });
//
//   // it('PHONE_CONFIRM', async () => {
//   //   const requestParams = { sessionId: 'test', confirmCode: 'test' };
//   //   await action(types.PHONE_CONFIRM, requestParams);
//   //   expect(mockDispatch).toHaveBeenCalledTimes(1);
//   // });
//
//   it('FETCH_USER_DATA_FOR_WIDGET no user', async () => {
//     await action(types.FETCH_USER_DATA_FOR_WIDGET);
//     expect(mockDispatch).toHaveBeenCalledTimes(1);
//   });
// });
