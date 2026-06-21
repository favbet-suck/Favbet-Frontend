import { BankCardBalancer } from '../../../../common/BankCardBalancer';
import { DynamicBCFormLoader } from '../../../../common/DynamicBCFormLoader';
import { WithdrawPaymentForm } from '../../../../types/withdraw';
import { AirCashWithdrawForm } from '../../PaymentForms/AirCash';
import { AvazaWithdrawForm } from '../../PaymentForms/Avaza';
import { AvePay } from '../../PaymentForms/AvePay';
import { BankCardWithdrawForm } from '../../PaymentForms/BankCard';
import { BCWithdrawForm } from '../../PaymentForms/BC';
import { CorvusPayWithdrawForm } from '../../PaymentForms/Corvus';
import { CryptoCurrencyWithdrawForm } from '../../PaymentForms/CryptoCurrency/connector';
import { DigitalMethodsForm } from '../../PaymentForms/DigitalMethods';
import { EcoPayzWithdrawForm } from '../../PaymentForms/EcoPayz';
import { EmailWithdrawForm } from '../../PaymentForms/EmailForm';
import { EpayWithdrawForm } from '../../PaymentForms/Epay';
import { GetaPayIbanWithdrawForm } from '../../PaymentForms/GetaPayIban';
import { IMPSWithdrawForm } from '../../PaymentForms/IMPS';
import { MuchBetterWithdrawForm } from '../../PaymentForms/MuchBetter';
import { PanKeeperWithdrawForm } from '../../PaymentForms/PanKeeperWithdrawForm';
import { PaymentIqWithdrawForm } from '../../PaymentForms/PaymentIq';
import { PayTMWithdrawForm } from '../../PaymentForms/PayTM';
import { PixWithdrawForm } from '../../PaymentForms/Pix';
import { PoslovnicaWithdrawForm } from '../../PaymentForms/Poslovnica';
import { PraxisWithdrawForm } from '../../PaymentForms/Praxis';
import { SafeChargeWithdrawForm } from '../../PaymentForms/SafeCharge';

const servicesFormsMap = {
  EPAY: EpayWithdrawForm,
  AIR_CASH: AirCashWithdrawForm,
  CORVUS_PAY: CorvusPayWithdrawForm,
  POSLOVNICA: PoslovnicaWithdrawForm,
  ECO_PAYZ: EcoPayzWithdrawForm,
  ADV_CASH: EmailWithdrawForm,
  SKRILL: EmailWithdrawForm,
  MUCH_BETTER: MuchBetterWithdrawForm,
  SAFE_CHARGE: SafeChargeWithdrawForm,
  BANK_CARD: DynamicBCFormLoader,
  SENSE_BANK: BCWithdrawForm,
  INTER_KASSA: BankCardWithdrawForm,
  HEXO_PAY: PanKeeperWithdrawForm,
  EPAY_BANK_CARD: BankCardBalancer,
  EASY_PAY: BankCardBalancer,
  NETELLER: EmailWithdrawForm,
  PRAXIS: PraxisWithdrawForm,
  RAPID_TRANSFER: DigitalMethodsForm,
  COINSPAID: CryptoCurrencyWithdrawForm,
  E_EX_WALLET_CRYPTO: CryptoCurrencyWithdrawForm,
  PAYTM: PayTMWithdrawForm,
  IMPS: IMPSWithdrawForm,
  PIX: PixWithdrawForm,
  PAYMENT_IQ: PaymentIqWithdrawForm,
  AVAZA: AvazaWithdrawForm,
  CHECKOUT: SafeChargeWithdrawForm,
  AVEPAY: AvePay,
  GETAPAY: AvePay,
  GETAPAY_IBAN: GetaPayIbanWithdrawForm,
  PAYPORT: AvePay
};

export const getFormByService = (
  serviceKey: string | null
): WithdrawPaymentForm | null => {
  if (!serviceKey) {
    return null;
  }

  return (
    (servicesFormsMap[
      serviceKey as keyof typeof servicesFormsMap
    ] as WithdrawPaymentForm) ?? null
  );
};
