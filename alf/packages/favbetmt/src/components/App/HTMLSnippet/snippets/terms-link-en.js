export default `
<style>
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
</style>
<div class="termsLinkWrapper">
  <a class="termsLink" href="/terms-and-conditions/" target="_blank">Terms and Conditions </a>
  <a class="termsLink" href="/license/" target="_blank">Legal Information</a>
  <a class="termsLink" href="/privacy_policy/" target="_blank">Privacy Policy</a>
</div>
`;
