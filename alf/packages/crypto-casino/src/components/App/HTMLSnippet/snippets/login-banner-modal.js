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
  .login-banner {
    background: url('/minio/claps/Banners/Sign-In-Sign-Up-Banners/sign-in-banner/mobile-loginBanner2024.webp');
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
    .login-banner {
      background: url('/minio/claps/Banners/Sign-In-Sign-Up-Banners/sign-in-banner/logInBanner2024.webp');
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
<div class="login-banner">
  <div class="wrapper">
    <p class="text">Start your journey,</p>
    <p class="text text-color">Sign In now!</p>
  </div>
</div>
`;
