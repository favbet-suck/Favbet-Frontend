export default `
       <style>
   .footer {
  display: flex;
  flex-direction: row;
  padding: 20px 0 25px;
  justify-content: space-between;
}

.gambleaware-icon {
  margin: auto;
}

.footer-restrictions {
  display: flex;
  align-items: center;
}

.footer-restrictions-text {
  font-family: 'Roboto Condensed', sans-serif;
  font-size: 12px;
  color: var(--txt_color_6);
  opacity: .8;
  margin-inline-end: 8px;
}

.footer-copyright {
  font-family: 'Roboto Condensed', sans-serif;
  font-size: 12px;
  font-weight: bold;
  color: var(--txt_color_6);
  opacity: .8;
}

@media screen and (max-width:1024px) {
  .footer-restrictions {
    padding-top: 5px;
    flex-direction: column;
    height: auto;
    margin-bottom: 10px;
  }

  .footer {
    flex-direction: column;
  }

  .gambleaware-icon {
    margin: 26px auto 0;
  }

  .footer-restrictions,
  .footer-copyright {
    text-align: center;
  }
}

@media screen and (max-width: 480px) {
  .footer {
    padding-bottom: 0;
  }

  .footer-restrictions {
    margin-bottom: 0;
  }

  .gambleaware-icon {
    margin: 26px auto;
  }
}

    </style>
    <div class="footer">
      <div>
        <div class="footer-restrictions">
          <div class="footer-restrictions-text">
            Обработка платежей - BINTPASH LTD. – HE 359736 - Themistokli Dervi, 6, Flat/Office D4, 1066 Nicosia, Cyprus
            Favorit.com.ua принадлежит и управляется Favorit United N.V. – Abraham Mendez Chumaceiro Blvd.50, Willemstad, Curacao.
          </div>
        </div>
        <div class="footer-copyright">© 2020 BetInvest Ltd. Все права защищены.</div>
      </div>
      <img class="gambleaware-icon" src="/images/snippetsMedia/18.png" alt="Gambleaware">
    </div>
  `;
