export default `
<style>
  .wrapper {
    position: absolute;
    display: flex;
    flex-direction: column;
    bottom: var(--b-spacing-ms);
    left: var(--b-spacing-ms);
  }
  .text {
    margin: 0;
    font-family: var(--fontFamily);
    font-size: var(--b-font-size-xxl);
    font-style: normal;
    font-weight: 900;
    line-height: normal;
    text-transform: uppercase;
  }
  .text-color {
    color: var(--accent_color_2);
  }
  .short-reg-banner {
    background: url('/minio/claps/Banners/Sign-In-Sign-Up-Banners/sign-UP-banner/signUpMobile.webp');
    background-size: cover;
    height: 184px;
    position: relative;
    width: 100%;
  }
  @media (max-width: 1023px) {
    .wrapper {
      bottom: 8px;
      left: 16px;
    }
    .text {
      font-size: var(--b-font-size-xl);
    }
  }
  @media (min-width: 1024px) {
    .short-reg-banner {
      background: url('/minio/claps/Banners/Sign-In-Sign-Up-Banners/sign-UP-banner/signUpDesktop.webp');
      background-position: 50%;
      background-size: cover;
      height: 100%;
      left: 0;
      position: absolute;
      top: 0;
      width: 100%;
    }
  }
</style>
<div class="short-reg-banner">
  <div class="wrapper">
    <p class="text">Start your journey,</p>
    <p class="text text-color">Sign Up now!</p>
  </div>
</div>
`;
