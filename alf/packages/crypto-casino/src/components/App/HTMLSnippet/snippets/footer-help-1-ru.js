export default `
<style>
    .footer-payments,
.footer-help {
  display: flex;
  align-items: center;
  margin: 15px auto;
  flex-wrap: wrap;
}

@media (max-width: 1023px) {
  .footer-payments,
  .footer-help {
    margin: 5px 0;
  }
}

@media (min-width: 1024px) {
  .contacts-phone-icon {
    display: none;
  }
}

.footer-payments, .footer-help {
  flex-direction: column;
}

.footer-help {
  justify-content: space-between;
  padding: 0 15px 15px;
}

.footer-help-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
}

.footer-help-list > * {
  margin: 0 8px;
}

.footer-help-list img {
  width: 40px;
  height: 40px;
}


.menuTitle {
     margin: 18px 0 10px 0;
    font-weight: var(--b-font-weight-bold);
    text-transform: uppercase;
    font-size: var(--b-font-size-l);
}

    .social-network{
        border-radius: 4px;
    }
.contacts-phone {
    color: #d1d7e5;
}
    </style>
    <div class="footer-payments">
        <div class="menuTitle">Платежные системы</div>
        <div class="footer-payments-list">
        <a href="/ru/deposits/" target="_blank" rel="noreferrer"><img src="/minio/footer/snippets/payments/maestro.svg" alt="Maestro"></a>
        <a href="/ru/deposits/" target="_blank" rel="noreferrer"><img src="/minio/footer/snippets/payments/mastercard.svg" alt="Mastercard"></a>
        <a href="/ru/deposits/" target="_blank" rel="noreferrer"><img src="/minio/footer/snippets/payments/visa.svg" alt="Visa"></a>
         <a href="/ru/deposits/" target="_blank" rel="noreferrer" style=" width: 86px;"><img src="/static/media/payment/logos/skrill.svg" style="max-width: 86px;" alt="skrill"></a>
         <a href="/ru/deposits/" target="_blank" rel="noreferrer" style="width: 86px;"><img src="/static/media/payment/logos/neteller.svg" style="max-width: 86px;" alt="neteller"></a>
        </div>
    </div>
    <div class="footer-help">
<div class="menuTitle">Контакты</div>
     <ul class="footer-help-list">
            <li class="contacts-phone">0 (800) 213 283 (бесплатно для Украины)</li>
            <br><li class="contacts-phone">support@claps.com</li>
         </ul>
        <div class="menuTitle">ПОДДЕРЖКА 24/7</div>
         <ul class="footer-help-list">
            <a href="tel:+380800213283" target="_blank" rel="noreferrer" class="contacts-phone-icon"><img src="/minio/footer/snippets/contacts/phone.svg" alt="Phone"></a>
            <a href="mailto:support@claps.com" rel="noreferrer"><img src="/minio/footer/snippets/contacts/mail.svg" alt="Mail"></a>
            <a onclick="window.ShowSupport()"><img src="/minio/footer/snippets/contacts/chat.svg" alt="Chat"></a>
         </ul>
        </div>
`;
