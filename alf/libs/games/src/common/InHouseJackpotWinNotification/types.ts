import { JackpotType } from '../../types';

export type WalletType = 'real' | 'preWagerBonus';

export interface IInHouseJackpotWinNotificationProps {
  notificationProps: {
    jackpotId: number;
    currency: string;
    amount: number;
    walletType: WalletType;
    jackpotType: JackpotType;
  };
  onClose: () => void;
}
