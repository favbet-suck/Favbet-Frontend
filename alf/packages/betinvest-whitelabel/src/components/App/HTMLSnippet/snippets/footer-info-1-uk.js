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
            ТОВ «БУКМЕКЕРСЬКА КОМПАНІЯ «ФАВБЕТ». Ліцензія на провадження діяльності з організації та проведення букмекерської діяльності від 28.12.2022 року, видана згідно з рішенням Комісії з регулювання азартних ігор та лотерей про видачу ліцензії № 433 від 13.12.2022. Термін дії ліцензії – 5 років. <br> Ліцензія на провадження діяльності з організації та проведення азартних ігор казино в мережі Інтернет від 20.04.2021 року, видана згідно з рішенням Комісії з регулювання азартних ігор та лотерей про видачу ліцензії № 137 від 05.04.2021. Термін дії ліцензії – 5 років. <br> Загальний середній відсоток виграшу (теоретичне повернення гравцю) складає 96%-97%
          </div>
        </div>
        <div class="footer-copyright">© 2023 ТОВ «БУКМЕКЕРСЬКА КОМПАНІЯ «ФАВБЕТ». Всі права захищені.</div>
      </div>
      <img class="gambleaware-icon" src="/minio/footer/snippets/21.png" alt="Gambleaware">
    </div>
`;
