export default `
    <style>
    .footer-clubs {
      flex: 1;
      background-color: rgba(12, 68, 136, 0.5);
      padding: 17px 0 14px;
      width: 100vw;
      position: relative;
      overflow: hidden;
    }
    
    .footer-clubs-list {
      list-style: none;
      display: flex;
      max-width: 1180px;
      margin: 0 auto;
      padding: 0;
      width: 95vw;
    }
    
    .footer-clubs-list > li {
      margin: 0 12px;
      position: relative;
      opacity: 0.8;
    }
    
    .footer-clubs-list > li:first-child {
      margin-inline-start: 0;
    }
    
    .footer-clubs-list > li:last-child {
      margin-inline-end: 0;
    }
    
    .footer-clubs-list > li:hover {
      opacity: 1;
    }
    
    .footer-clubs-list > li:nth-child(3) {
      margin-inline-start: auto;
    }
    
    .footer-clubs-list > li:nth-child(11) {
      margin-inline-end: auto;
    }
    
    .footer-clubs-list > li:nth-child(3),
    .footer-clubs-list > li:nth-child(9) {
      margin-inline-end: 24px;
    }
    
    .footer-clubs-list > li:nth-child(3):after,
    .footer-clubs-list > li:nth-child(9):after {
      content: '';
      display: block;
      width: 1px;
      height: 100%;
      opacity: 0.8;
      background-color: #7085ae;
      position: absolute;
      left: calc(100% + 24px);
      top: 0;
    }
    
    @media screen and (max-width: 1024px) {
      .footer-clubs-list {
        flex-wrap: wrap;
      }
    
      .footer-clubs {
        width: 100vw;
      }
    
      .footer-clubs-list > li {
        margin-bottom: 14px;
      }
    
      .footer-clubs-list > li:first-child {
        margin-inline-start: 12px;
      }
    
      .footer-clubs-list > li:first-child {
        margin-inline-end: 12px;
      }
    
      .footer-clubs-list {
        width: 100vw;
      }
    
      .footer-clubs-list > li:nth-child(3),
      .footer-clubs-list > li:nth-child(9) {
        margin-inline-end: auto;
      }
    
      .footer-clubs-list > li:nth-child(1):after,
      .footer-clubs-list > li:nth-child(7):after {
        content: '';
        display: block;
        width: 1px;
        height: 100%;
        opacity: 0.8;
        background-color: #7085ae;
        position: absolute;
        left: calc(100% + 24px);
        top: 0;
      }
    
      .footer-clubs-list > li:nth-child(3):after,
      .footer-clubs-list > li:nth-child(9):after {
        content: none;
      }
    }
    </style>
    <div class="footer-clubs">
     <ul class="footer-clubs-list">
        <li><a href="http://federbet.com" target="_blank" rel="noreferrer"><img src="/images/snippetsMedia/clubs/FB.png" alt="Feber"></a></li>
        <li><a href="https://validator.antillephone.com/validate?domain=www.favorit.com.ua&seal_id=41a195a31fb9aa638d74b89381136c117932d8a565a92e9a30a081cfc9bc86bcac9fc4144d9b39be87528c92685f8956&stamp=ce7dd7597c66fb4009ab6cdc14f890ff" target="_blank" rel="noreferrer"><img src="/images/snippetsMedia/clubs/www.favbet.png" alt="www.favbet.png"></a></li>
        <li><a href="https://upl.ua/ua/tournaments/championship/406" target="_blank" rel="noreferrer"><img src="/images/snippetsMedia/clubs/favbet_liga.svg" alt="favbet_liga.svg"></a></li>
        <li><a href="http://www.fcdynamo.kiev.ua" target="_blank" rel="noreferrer"><img src="/images/snippetsMedia/clubs/dynamo.png" alt="dynamo.png"></a></li>
        <li><a href="http://zarya-lugansk.com" target="_blank" rel="noreferrer"><img src="/images/snippetsMedia/clubs/zarja.png" alt="zarja.png"></a></li>
        <li><a href="https://fcmariupol.com" target="_blank" rel="noreferrer"><img src="/images/snippetsMedia/clubs/mariup.png" alt="mariup.png"></a></li>
        <li><a href="https://fco.com.ua" target="_blank" rel="noreferrer"><img src="/images/snippetsMedia/clubs/alexandria.png" alt="alexandria.png"></a></li>
        <li><a href="https://koloskovalivka.com" target="_blank" rel="noreferrer"><img src="/images/snippetsMedia/clubs/kolos.png" alt="kolos.png"></a></li>
        <li><a href="http://fcrukh.com/main" target="_blank" rel="noreferrer"><img src="/images/snippetsMedia/clubs/rukh.png" alt="rukh.png"></a></li>
        <li><a href="http://fc.obolon.ua" target="_blank" rel="noreferrer"><img src="/images/snippetsMedia/clubs/obolon.png" alt="obolon.png"></a></li>
        <li><a href="http://chernomorets.odessa.ua" target="_blank" rel="noreferrer"><img src="/images/snippetsMedia/clubs/chornomorec.png" alt="chornomorec.png"></a></li>
        <li><img src="/images/snippetsMedia/clubs/securecode.svg" alt="securecode.svg"></li>
        <li><img src="/images/snippetsMedia/clubs/VerifiedByVisa.svg" alt="VerifiedByVisa.svg"></li>
        <li><img src="/images/snippetsMedia/clubs/Security_Standart_Council.svg" alt="Security_Standart_Council.svg"></li>
      </ul>
    </div>
  `;
