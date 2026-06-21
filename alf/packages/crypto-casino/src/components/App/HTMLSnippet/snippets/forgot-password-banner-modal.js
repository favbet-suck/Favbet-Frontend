export default `
<style>
    .wrapper {
        position: absolute;
        display: flex;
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
        background: url('/minio/claps/Banners/forgot-password/forgot_password_banner_mob.webp');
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
            background: url('/minio/claps/Banners/forgot-password/forgot_password_banner.webp');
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
        <span class="text">PASSWORD <span class="text text-color">RECOVERY</span></span>
    </div>
</div>
`;
