import { prop } from 'ramda';
import { shallow } from 'zustand/shallow';
import { useCryptoRateSelector } from '../../store';

export const useIsCryptoRatesLoading = () =>
  useCryptoRateSelector(() => prop('isProcessing'), [], shallow);
