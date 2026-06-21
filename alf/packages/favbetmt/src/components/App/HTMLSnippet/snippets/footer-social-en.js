export default `
           <style>
 .footer-socials {
  display: flex;
  flex-direction: column;
  width: 95vw;
  margin: 0 auto;
}

.menuTitle {
  font-size: 16px;
  font-weight: bold;
  color: #ffffff;
  text-align: center;
  margin: 18px 0 10px 19px;
  text-transform: uppercase;
}

@media (max-width: 1023px) {
  .menuTitle {
    margin: 10px 0;
  }
}

.footer-socials-list {
  display: flex;
  list-style: none;
  margin: 0 auto;
  padding: 0;
  flex-wrap: wrap;
}

.footer-socials-list li {
  margin: 8px;
}

@media (max-width: 400px) {
  .footer-socials-list li {
    margin: 8px;
  }
}

.footer-socials-list li img {
  width: 40px;
  height: 40px;
  border-radius: 3px;
}

    </style>
    <div class="footer-socials">
       <div class="menuTitle">We are in social networks</div>
       <ul class="footer-socials-list">
          <li><a href="https://www.facebook.com/favbetukraine" target="_blank" rel="noreferrer"><img src="/images/snippetsMedia/socials/facebook.svg" alt="Facebook"></a></li>
          <li><a href="https://www.youtube.com/c/ФаворитСпортТВ/featured " target="_blank" rel="noreferrer"><img src="/images/snippetsMedia/socials/youtube.svg" alt="Youtube"></a></li>
          <li><a href="https://www.instagram.com/favorit_favbet/" target="_blank" rel="noreferrer"><img src="/images/snippetsMedia/socials/instagram.svg" alt="Instagram"></a></li>
          <li><a href="https://invite.viber.com/?g2=AQBC8wq%2BTRBLGkjh%2FImzBJjTXbJCwfmkrb3B8JvFyxnkaIdPS5DKgYcbTMowTmZy" target="_blank" rel="noreferrer"><img src="/images/snippetsMedia/socials/viber.svg" alt="Viber"></a></li>
          <li><a href="https://t.me/favbetofficial" target="_blank" rel="noreferrer"><img src="/images/snippetsMedia/socials/telegram.svg" alt="Telegram"></a></li>
       </ul>
    </div>
  `;
