export default `
<style>
.footer-restrictions-text {
  font-family: 'Roboto Condensed', sans-serif;
  font-size: 12px;
  color: var(--color-gray-secondary);
  opacity: .8;
  text-align: center;
  padding: 20px 0 40px;
}
.flex-container {
  display: flex;
}
.icons-list {
  justify-content: space-around;
  align-items: center;
  margin-bottom: 40px;  
}
.img-size {
  max-height: 40px;
}
.how-to-dep {
  justify-content: center;
  align-items: center;
  padding: 20px 0;
  margin-bottom: 40px;
}
.how-to-dep > a:nth-child(1) {
  margin-inline-end: 5px;
}
.how-to-dep > a:nth-child(2) {
  margin-inline-start: 5px;
}

@media screen and (max-width: 480px) {
  .img-size {
    max-height: 25px;
  }
}
    </style>
    <div class="footer">
<div class="footer-restrictions-text">
Favbet Limited is a company registered in accordance with Maltese Law with registration no C84427,<br>
Registered office: Level 3 (Suite No. 2096), Tower Business Centre, Tower Street, Swatar, Birkirkara BKR 4013, Malta;<br>
Favbet Limited is operating and regulated under the Malta Gaming Authority and holds the remote gaming license MGA/B2C/473/2018 issued on the 25 th September 2019.<br><br>
Gambling can be addictive. Please know your limits and gamble responsibly.<br>
Over 18s only.
</div>
<div class="icons-list flex-container">

                  <a href="https://www.authorisation.mga.org.mt/verification.aspx?lang=EN&amp;company=aaeca03f-e9da-4c76-b941-caf1139806f4&amp;details=1" target="_blank">
                  <img class="img-size" src="/minio/footer/snippets/mga_logo.png"> </a>

               <!--<img src="/minio/footer/snippets/line.svg">-->

            <a href="https://ecogra.org/forms/adr-dispute-step-1" target="_blank">
                <img class="img-size" style="" src="/minio/footer/snippets/eCogra_Seals-01_ADR-01.png">
            </a>

               <!--<img src="/minio/footer/snippets/line.svg">-->

            <a href="https://www.begambleaware.org/" target="_blank">
                <img class="img-size" src="/minio/footer/snippets/gamble-aware-logo.svg">
            </a>

</div>
<div class="how-to-dep flex-container">
  <a href="/howtodep/#ecopayz" target="_blank"><img src="/minio/footer/snippets/eco-payz.svg" width="75" height="18"></a>
</div>
</div>
  `;
