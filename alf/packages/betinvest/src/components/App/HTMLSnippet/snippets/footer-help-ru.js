export default `
        <style>
    .footer-payments,
.footer-help {
  width: 100vw;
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
  margin: 18px 0 10px 19px;
}
    </style>
    <div class="footer-payments">
        <div class="menuTitle">Платежные системы</div>
        <div class="footer-payments-list">
        <a href="https://www.favorit.com.ua/ru/page/deposits" target="_blank" rel="noreferrer"><img src="/images/snippetsMedia/payments/maestro.svg" alt="Maestro"></a>
        <a href="https://www.favorit.com.ua/ru/page/deposits" target="_blank" rel="noreferrer"><img src="/images/snippetsMedia/payments/mastercard.svg" alt="Mastercard"></a>
        <a href="https://www.favorit.com.ua/ru/page/deposits" target="_blank" rel="noreferrer"><img src="/images/snippetsMedia/payments/visa.svg" alt="Visa"></a>
        </div>
    </div>
    <div class="footer-help">
        <div class="menuTitle">ПОДДЕРЖКА 24/7</div>
         <ul class="footer-help-list">
            <a href="tel:+380800210414" target="_blank" rel="noreferrer"><img src="/images/snippetsMedia/contactsIcons/phone.svg" alt="Phone"></a>
            <a href="mailto:help@favoritua.com" rel="noreferrer"><img src="/images/snippetsMedia/contactsIcons/mail.svg" alt="Mail"></a>
            <a onclick="window.ShowSupport()"><img src="/images/snippetsMedia/contactsIcons/chat.svg" alt="Chat"></a>
            <a href="https://t.me/FavoritSupportBot" target="_blank" rel="noreferrer"><img src="/images/snippetsMedia/contactsIcons/send.svg" alt="Send"></a>
            <a href="https://www.oki-toki.net/widget/?r=7772&lang=ru&logo=https://2bytes.org/files/fav/_thumb_46446.png" target="_blank" rel="noreferrer"><img src="/images/snippetsMedia/contactsIcons/support.svg" alt="Support"></a>
         </ul>
        </div>
    </div>
  `;
