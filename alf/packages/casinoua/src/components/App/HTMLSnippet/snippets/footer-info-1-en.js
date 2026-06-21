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
            “BETTING COMPANY “FAVBET” LLC. The license for organizing and conducting bookmaking activities dated December 28, 2022, issued in accordance with the decision of the Gambling and Lotteries Regulation Commission on the issuance of license No. 433 dated December 13, 2022. The license is valid for 5 years. <br> The license for organizing and conducting online casino gambling activities dated April 20, 2021, issued in accordance with the decision of the Gambling and Lotteries Regulation Commission on the issuance of license No. 137 dated April 05, 2021. The license is valid for 5 years. <br>The overall average winning percentage (theoretical return to the player) is 96%-97%
          </div>
        </div>
        <div class="footer-copyright">© 2023 “BETTING COMPANY “FAVBET” LLC. All rights reserved.</div>
      </div>
      <img class="gambleaware-icon" src="/minio/footer/snippets/21.png" alt="Gambleaware">
    </div>
`;
