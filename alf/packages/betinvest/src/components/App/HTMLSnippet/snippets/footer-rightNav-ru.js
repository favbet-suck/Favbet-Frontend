export default `
           <style>
 .footer-right-nav {
  display: flex;
  flex-flow: row wrap;
  justify-content: center;
}

.footer-right-nav > div:not(:last-of-type) {
  margin-inline-end: 30px;
}

.footer-right-nav .menuTitle {
  font-size: 16px;
  font-weight: bold;
  margin-bottom: 4px;
  text-transform: uppercase;
}

.footer-list,
.footer-contacts-list {
  list-style: none;
  padding: 0;
  margin: 0 0 17px;
}

.footer-list li,
.footer-contacts-list li {
  margin-bottom: 6px;
  font-size: 14px;
  font-weight: normal;
}

.footer-payments-list {
  max-width: 198px;
  display: flex;
  flex-flow: row wrap;
}

.footer-payments-list > * {
  margin: 4px;
}

.footer-contacts-list *:not(.contacts-icons-title):not(.contacts-icons),
.footer-socials-list > *,
.footer-payments-list > *,
.footer-list > * {
  opacity: 0.8;
}

.footer-contacts-list *:not(.contacts-icons-title):not(.contacts-icons):hover,
.footer-socials-list > *:hover,
.footer-payments-list > *:hover,
.footer-list > *:hover {
  opacity: 1;
}

.footer-socials-list {
  display: flex;
}

.footer-socials-list > * {
  margin-inline-end: 10px;
}

.contacts-icons > * {
  margin-inline-end: 12px;
}

.contacts-icons a {
  cursor: pointer;
}

.footer-contacts-list > .contacts-phone {
  color: #d1d7e5;
  font-size: 17px;
}

    </style>
    <div class="footer-right-nav">
      <div>
         <div class="menuTitle">Платежные системы</div>
         <div class="footer-payments-list">
            <a href="https://www.favorit.com.ua/ru/page/deposits" target="_blank" rel="noreferrer"><img src="/images/snippetsMedia/payments/maestro.svg" alt="Maestro"></a>
            <a href="https://www.favorit.com.ua/ru/page/deposits" target="_blank" rel="noreferrer"><img src="/images/snippetsMedia/payments/mastercard.svg" alt="Mastercard"></a>
            <a href="https://www.favorit.com.ua/ru/page/deposits" target="_blank" rel="noreferrer"><img src="/images/snippetsMedia/payments/visa.svg" alt="Visa"></a>
          </div>
      </div>
      <div>
        <div class="menuTitle">Контакты</div>
         <ul class="footer-contacts-list">
            <li class="contacts-phone">0 (800) 210 414</li>
            <li><a href="mailto:help@favoritua.com">help@favoritua.com</a></li>
            <li class="contacts-icons-title">ПОДДЕРЖКА 24/7</li>
            <li class="contacts-icons">
                <a onclick="window.ShowSupport()"><img src="/images/snippetsMedia/contactsIcons/chat.svg" alt="Chat"></a>
                <a href="https://t.me/FavoritSupportBot" target="_blank" rel="noreferrer"><img src="/images/snippetsMedia/contactsIcons/send.svg" alt="Send"></a>
                <a href="https://www.oki-toki.net/widget/?r=7772&lang=ru&logo=https://2bytes.org/files/fav/_thumb_46446.png" target="_blank" rel="noreferrer"><img src="/images/snippetsMedia/contactsIcons/support.svg" alt="Support"></a>
            </li>
            <li><a href="https://www.favorit.com.ua/page/jobs/" target="_blank" rel="noreferrer">Вакансии</a></li>
         </ul>
         <div class="menuTitle">Мы в социальных сетях</div>
         <ul class="footer-list footer-socials-list">
            <li><a href="https://www.facebook.com/favbetukraine" target="_blank" rel="noreferrer"><img src="/images/snippetsMedia/socials/facebook.svg" alt="Facebook"></a></li>
            <li><a href="https://www.youtube.com/c/ФаворитСпортТВ/featured " target="_blank" rel="noreferrer"><img src="/images/snippetsMedia/socials/youtube.svg" alt="Youtube"></a></li>
            <li><a href="https://www.instagram.com/favorit_favbet/" target="_blank" rel="noreferrer"><img src="/images/snippetsMedia/socials/instagram.svg" alt="Instagram"></a></li>
            <li><a href="https://invite.viber.com/?g2=AQBC8wq%2BTRBLGkjh%2FImzBJjTXbJCwfmkrb3B8JvFyxnkaIdPS5DKgYcbTMowTmZy" target="_blank" rel="noreferrer"><img src="/images/snippetsMedia/socials/viber.svg" alt="Viber"></a></li>
            <li><a href="https://t.me/favbetofficial" target="_blank" rel="noreferrer"><img src="/images/snippetsMedia/socials/telegram.svg" alt="Telegram"></a></li>
         </ul>
      </div>
    </div>
  `;
