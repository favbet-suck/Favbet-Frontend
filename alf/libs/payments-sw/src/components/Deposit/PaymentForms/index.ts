import { BankCardBalancer } from '../../../common/BankCardBalancer';
import { DynamicBCFormLoader } from '../../../common/DynamicBCFormLoader';
import { CryptoCurrencyDepositForm } from './CryptoCurrency/connector';
import { DigitalMethodsForm } from './DigitalMethods/connector';
import { PaySenseDepositForm } from './PaySense/connector';
import { TerminalsForm } from './Terminals/connector';
import { AbonDepositForm } from './Abon';
import { AdvCashDepositForm } from './AdvCash';
import { AirCashDepositForm } from './AirCash';
import { BankCardDepositForm } from './BankCard';
import { BCDepositForm } from './BC';
import { CorvusPayDepositForm } from './CorvusPay';
import { EcoPayzDepositForm } from './EcoPayz';
import { EexwalletForm } from './EexwalletForm';
import { EmailDepositForm } from './EmailForm';
import { EpayDepositForm } from './Epay';
import { MuchBetterDepositForm } from './MuchBetter';
import { PayCekDepositForm } from './PayCek';
import { PaymentIqDepositForm } from './PaymentIq';
import { PoslovnicaDepositForm } from './Poslovnica';
import { PraxisDepositForm } from './Praxis';
import { RixusDepositForm } from './Rixus';
import { SafeChargeDepositForm } from './SafeCharge';
import { SportPayDepositForm } from './SportPay';

export const servicesFormsMap = {
  EPAY: EpayDepositForm,
  AIR_CASH: AirCashDepositForm,
  ABON: AbonDepositForm,
  CORVUS_PAY: CorvusPayDepositForm,
  POSLOVNICA: PoslovnicaDepositForm,
  PAY_CEK: PayCekDepositForm,
  GOOGLE_PAY: DigitalMethodsForm,
  APPLE_PAY: DigitalMethodsForm,
  APPLE_PAY_DIRECT: DigitalMethodsForm,
  BANK_CARD: DynamicBCFormLoader,
  SENSE_BANK: BCDepositForm,
  EPAY_BANK_CARD: BankCardBalancer,
  EASY_PAY: BankCardBalancer,
  INTER_KASSA: BankCardDepositForm,
  HEXO_PAY: BankCardDepositForm,
  ECO_PAYZ: EcoPayzDepositForm,
  SKRILL: EmailDepositForm,
  ADV_CASH: AdvCashDepositForm,
  MUCH_BETTER: MuchBetterDepositForm,
  SAFE_CHARGE: SafeChargeDepositForm,
  NETELLER: EmailDepositForm,
  PRAXIS: PraxisDepositForm,
  RAPID_TRANSFER: DigitalMethodsForm,
  COINSPAID: CryptoCurrencyDepositForm,
  E_EX_WALLET: EexwalletForm,
  E_EX_WALLET_CRYPTO: CryptoCurrencyDepositForm,
  PAYTM: DigitalMethodsForm,
  UPI: DigitalMethodsForm,
  UPI_P2P: DigitalMethodsForm,
  PHONE_PE_P2P: DigitalMethodsForm,
  BOLETO: RixusDepositForm,
  PIX: RixusDepositForm,
  SPORT_PAY: SportPayDepositForm,
  PAYMENT_IQ: PaymentIqDepositForm,
  TERMINALS: TerminalsForm,
  CHECKOUT: SafeChargeDepositForm,
  PAYSENSE: PaySenseDepositForm,
  AVEPAY: DigitalMethodsForm,
  GETAPAY: DigitalMethodsForm,
  PAYPORT: DigitalMethodsForm
};
