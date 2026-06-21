# 🪙 Adding a New Cryptocurrency to the Platform

This guide describes the necessary steps to integrate a new cryptocurrency into the platform.

---

## 🔧 Payment Service Updates

1. **Add the new cryptocurrency ID** in the file:

   `libs/payments-sw/src/constants/index.ts`

    - Add it to the `PAYMENT_SERVICE_IDS` object → `CRYPTO`

2. **If the currency requires a Memo/Tag field for withdrawals**, add its ID to the array:

   `WITHDRAWAL_REQUIRED_MEMO_TOKENS`

3. **Update partner's `PAYMENT_SIDS` and `PAYMENT_SERVICES` objects by adding currency with ID**

---

## 🧩 CMS Configuration

Update the following sections in `siteSettings.json`:

- `otherSettings.crypto.wallets` – add the wallet entry for the new currency
- `otherSettings.paymentServicesDescription` – add a description for the payment service
- `Documents/currencies/wallets` - add the currency icon(s) to CMS in format `<CURRENCY_SHORT_NAME>.svg` 24x24px
- `otherSettings.crypto.filterField.options` – *(optional)* include the currency in UI filters

---

## ✅ Backend Integration

Ensure the new currency is included in the following places:

- API responses:
    - `/service/ext_pay_sys/v1/claps/service_list`
    - `/service/fin_engine/v1/get_crypto_rates`

- WebSocket:
    - `"get_user"` message → inside the `fe_wallets` array

---

## 🧪 Final Checklist

- [ ] Added to `PAYMENT_SERVICE_IDS`
- [ ] Added to `WITHDRAWAL_REQUIRED_MEMO_TOKENS` if required
- [ ] `siteSettings.json` and/or CMS updated
- [ ] Currency appears in required API responses
- [ ] Included in WebSocket `fe_wallets` data
- [ ] Full flow tested (deposit, withdrawal, UI visibility, filters, bonuses)

---

> 📌 **Tip:** After implementation, thoroughly test all flows across environment to ensure stability and correct display.
