export default `<style>
.successTitle { 
text-align: center; 
color: var(--txt_color_3);
font-weight: bold;
text-transform: none;
margin-bottom: 30px;
font-size: 20px;
}
.termsLinkWrapper {
    display: flex;
    justify-content: space-between;
    gap: var(--b-spacing-s);
    padding: var(--b-spacing-s);
  }
  .termsLink {
    color: var(--txt_color_3);
    font-weight: var(--b-font-weight-bold);
    font-size: var(--b-font-size-m);
    text-decoration: underline;
  }
.createWallet {
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 54px;
    padding: 0 var(--b-spacing-m);
    border-radius: var(--b-border-radius-xs);
    border: 1px solid #CACACA;
    color: var(--txt_color_3);
    font-size: var(--b-font-size-l);
    text-transform: uppercase;
  }
  
  .createWallet:hover {
    border: 1px solid #0bb37d;
    opacity: 0.7;
  }
</style>
<div class="">
 <p class="successTitle">Your account has been successfully registered. <br> Top up your account and get bonuses!<br></p>
<div class="termsLinkWrapper">
  <a class="termsLink" href="/en/terms-and-conditions/" target="_blank">Terms and Conditions </a>
  <a class="termsLink" href="/en/license/" target="_blank">Legal Information</a>
  <a class="termsLink" href="/en/privacy_policy/" target="_blank">Privacy Policy</a>
</div>
<a class="createWallet" href="/personal-office/responsible-gambling/">Discover limit tools</a>
</div>`;
