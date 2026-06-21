export default `
<style>

.customFooter .footer {
    flex-direction: column;
}

.customFooter .footer-restrictions, .customFooter .footer-copyright {
    text-align: center;
}

.customFooter .footer-restrictions {
    padding-top: 5px;
    flex-direction: column;
    height: auto;
    margin-bottom: 8px;
}

.customFooter .gambleaware-icon {
    margin: 26px auto 0;
}

   .footer {
  display: flex;
  flex-direction: row;
  padding: 20px 5px 25px;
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
  color: var(--color-gray-secondary);
  opacity: .8;
  margin-inline-end: 8px;
}

.footer-copyright {
  font-family: 'Roboto Condensed', sans-serif;
  font-size: 12px;
  font-weight: bold;
  color: var(--color-gray-secondary);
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
  .gambleaware-icon {
    margin: 26px auto;
  }
}

    </style>
    <div class="footer">
      <div>
        <div class="footer-restrictions">
          <div class="footer-restrictions-text">
           ООО «БУКМЕКЕРСКАЯ КОМПАНИЯ «ФАВБЕТ». Лицензия на осуществление деятельности по организации и проведению букмекерской деятельности от 28.12.2022 года, выдана согласно решению Комиссии по регулированию азартных игр и лотерей о выдаче лицензии № 433 от 13.12.2022. Срок действия лицензии – 5 лет. <br> Лицензия на осуществление деятельности по организации и проведению азартных игр казино в сети Интернет от 20.04.2021 года, выдана согласно решению Комиссии по регулированию азартных игр и лотерей о выдаче лицензии № 137 от 05.04.2021. Срок действия лицензии – 5 лет. <br> Общий средний процент выигрыша (теоретическое возвращение игроку) составляет 96% - 97%
          </div>
        </div>
        <div class="footer-copyright">© 2023 ООО «БУКМКЕРСКАЯ КОМПАНИЯ «ФАВБЕТ». Все права защищены.</div>
      </div>
      <img class="gambleaware-icon" src="/minio/footer/snippets/21.png" alt="Gambleaware">
    </div>
`;
