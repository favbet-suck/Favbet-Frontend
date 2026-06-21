// TODO fix + move into actions
it.todo('user reducers tests dummy');

// import {
//   activeWallet as activeWalletMock,
//   parsedWallets,
//   rawWallets
// } from '../../store/mocks';
// import { parseBTagParam } from '../../utils/parseBTagParam';
// import { initialState, reducers } from './index';
// import { types } from './types';
//
// describe('user/reducers', () => {
//   describe('user/reducers/CONFIGURE_WALLETS', () => {
//     it('CONFIGURE_WALLETS should update user wallets', () => {
//       const state = {
//         ...initialState,
//         wallets: rawWallets
//       };
//       const { wallets } = reducers[types.CONFIGURE_WALLETS](state);
//
//       expect(wallets).toEqual(parsedWallets);
//     });
//
//     it('CONFIGURE_WALLETS should set active user wallet', () => {
//       const state = {
//         ...initialState,
//         wallets: rawWallets
//       };
//       const { activeWallet } = reducers[types.CONFIGURE_WALLETS](state);
//
//       expect(activeWallet).toEqual(activeWalletMock);
//     });
//   });
//
//   describe('user/reducers/SET_USER_B_TAG', () => {
//     it('should update bTag in settings', () => {
//       const payload = 'test';
//       const action = {
//         type: types.SET_USER_B_TAG,
//         payload
//       };
//
//       const newState = reducers[action.type](initialState, action.payload);
//
//       expect(newState.settings.bTag).toEqual(parseBTagParam(payload));
//     });
//   });
//
//   describe('user/reducers/SET_DOCUMENTS', () => {
//     it('should update documents', () => {
//       const documents = ['passport', 'idCard'];
//       const action = {
//         type: types.SET_DOCUMENTS,
//         documents
//       };
//
//       const newState = reducers[action.type](initialState, action.documents);
//
//       expect(newState.documents).toEqual(documents);
//     });
//   });
//
//   describe('user/reducers/SET_PHONE', () => {
//     it('should update phoneNumber', () => {
//       const phoneNumber = '+380967283231';
//       const action = {
//         type: types.SET_PHONE,
//         phoneNumber
//       };
//
//       const newState = reducers[action.type](initialState, action.phoneNumber);
//
//       expect(newState.phoneNumber).toEqual(phoneNumber);
//     });
//   });
//
//   describe('user/reducers/SET_ACCOUNT_DATA', () => {
//     it('should update changeUser', () => {
//       // todo use supported fields
//       const data = {
//         username: 'testuser@bet.test',
//         sex: 'Male'
//       };
//       const action = {
//         type: types.SET_ACCOUNT_DATA,
//         data
//       };
//
//       const newState = reducers[action.type](initialState, action.data);
//
//       expect(newState).toEqual({
//         ...initialState,
//         ...data
//       });
//     });
//   });
//
//   describe('user/reducers/SET_NOTIFICATIONS', () => {
//     it('should update sourceOfNotifications', () => {
//       const sourceOfNotifications = 'email';
//       const action = {
//         type: types.SET_NOTIFICATIONS,
//         sourceOfNotifications
//       };
//
//       const newState = reducers[action.type](
//         initialState,
//         action.sourceOfNotifications
//       );
//
//       expect(newState.userOptions.sourceOfNotifications).toEqual(
//         sourceOfNotifications
//       );
//     });
//   });
//
//   describe('user/reducers/SET_MESSAGES_COUNT', () => {
//     it('should update messagesCount', () => {
//       const messagesCount = 5;
//       const action = {
//         type: types.SET_MESSAGES_COUNT,
//         payload: messagesCount
//       };
//
//       const newState = reducers[action.type](initialState, action.payload);
//
//       expect(newState.counters.messagesCount).toBe(messagesCount);
//     });
//   });
//
//   describe('user/reducers/SET_USER', () => {
//     it('should update state with user info', () => {
//       const payload = {
//         account: {},
//         wallets: [],
//         services: [],
//         userOptions: {},
//         statuses: {},
//         isLoggedIn: true
//       };
//
//       const action = { type: 'SET_USER', payload };
//       const newState = reducers[action.type](initialState, action.payload);
//
//       expect(newState.role).toBe('user');
//       expect(newState.userInfoLoaded).toBe(true);
//     });
//
//     it('should update state to initialState if not logged in', () => {
//       const payload = {
//         isLoggedIn: false
//       };
//
//       const action = { type: 'SET_USER', payload };
//       const newState = reducers[action.type](initialState, action.payload);
//
//       expect(newState).toEqual({ ...initialState, userInfoLoaded: true });
//     });
//   });
//
//   describe('user/reducers/SET_USER_INFO_LOADED', () => {
//     it('should update userInfoLoaded', () => {
//       const userInfoLoaded = true;
//       const action = { type: 'SET_USER_INFO_LOADED', payload: userInfoLoaded };
//
//       const newState = reducers[action.type](initialState, action.payload);
//
//       expect(newState.userInfoLoaded).toBe(userInfoLoaded);
//     });
//   });
//
//   describe('user/reducers/UPDATE_WALLET_BALANCE', () => {
//     it('should update wallet balances', () => {
//       const walletHash = '#';
//       const deposit = 100;
//
//       const action = {
//         type: 'UPDATE_WALLET_BALANCE',
//         payload: { walletHash, deposit }
//       };
//
//       const state = {
//         ...initialState,
//         wallets: [
//           {
//             walletHash: '#',
//             baseBalance: 100,
//             bonusBalance: 50,
//             deposit: 150
//           }
//         ],
//         activeWallet: {
//           walletHash: '#',
//           baseBalance: 100,
//           bonusBalance: 50,
//           deposit: 150
//         }
//       };
//
//       const newState = reducers[action.type](state, action.payload);
//
//       expect(newState.wallets[0].baseBalance).toBe(deposit);
//       expect(newState.wallets[0].deposit).toBe(
//         deposit + newState.wallets[0].bonusBalance
//       );
//       expect(newState.wallets[0].bonusBalance).toBe(
//         state.activeWallet.bonusBalance
//       );
//     });
//   });
//
//   describe('user/reducers/SET_COUNTERS', () => {
//     it('should update counters', () => {
//       const counters = {
//         messagesCount: 10,
//         bonusCount: 5,
//         freeSpinCount: 7
//       };
//
//       const action = { type: 'SET_COUNTERS', payload: counters };
//       const newState = reducers[action.type](initialState, action.payload);
//
//       expect(newState.counters.messagesCount).toBe(counters.messagesCount);
//       expect(newState.counters.bonusCount).toBe(counters.bonusCount);
//       expect(newState.counters.freeSpinCount).toBe(counters.freeSpinCount);
//     });
//   });
//
//   describe('user/reducers/SET_VERIFICATION_MESSAGE', () => {
//     it('should update verificationMessageType', () => {
//       const verificationMessageType = 'approved';
//       const action = {
//         type: 'SET_VERIFICATION_MESSAGE',
//         payload: { verificationMessageType }
//       };
//
//       const newState = reducers[action.type](initialState, action.payload);
//
//       expect(newState.verificationMessageType).toBe(verificationMessageType);
//     });
//   });
//
//   describe('user/reducers/SET_BANK_ACCOUNTS', () => {
//     it('should update bankAccounts', () => {
//       const accounts = ['visa', 'mastercard'];
//       const action = { type: 'SET_BANK_ACCOUNTS', payload: { accounts } };
//
//       const newState = reducers[action.type](initialState, action.payload);
//
//       expect(newState.bankAccounts).toEqual(accounts);
//     });
//   });
//
//   describe('user/reducers/SET_LINE_VIEW', () => {
//     it('should update lineViewType', () => {
//       const localStorage = 1;
//       const action = { type: 'SET_LINE_VIEW', payload: localStorage };
//
//       const newState = reducers[action.type](initialState, action.payload);
//
//       expect(newState.settings.lineViewType).toBe(localStorage);
//     });
//   });
//
//   describe('user/reducers/SET_BONUS_WALLET', () => {
//     it('should update activeWallet deposit and bonusBalance', () => {
//       const deposit = 100;
//       const action = { type: 'SET_BONUS_WALLET', payload: { deposit } };
//
//       const newState = reducers[action.type](initialState, action.payload);
//
//       expect(newState.activeWallet.deposit).toBe(
//         Number(initialState.activeWallet.baseBalance || 0) + Number(deposit)
//       );
//       expect(newState.activeWallet.bonusBalance).toBe(deposit);
//     });
//   });
// });
