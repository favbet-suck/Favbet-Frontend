export default `
<style>
    .wrapper {
        position: absolute;
        bottom: 35px;
        left: 25px;
    }

    .text {
        margin: 0;
        font-size: var(--b-font-size-xxxl);
        font-style: normal;
        font-weight: 900;
        line-height: normal;
        text-transform: uppercase;
    }

    @media (max-width: 1023px) {
        .wrapper {
            bottom: 8px;
            left: 16px;
        }
        .text {
            font-size: var(--b-font-size-xl);
        }
        .login-banner {
            position: relative;
            background: url('/minio/claps/Banners/forgot-password/forgot_password_banner_mob.png');
            width: 100%;
            height: 138px;
            background-size: cover;
        }
    }

    @media (min-width: 1024px) {
        .login-banner {
            background: url('/minio/claps/Banners/forgot-password/forgot_password_banner.png');
            background-position: 50%;
            background-size: cover;
            width: 100%;
            height: 100vh;
        }
        .text-color {
            color: var(--accent_color_2);
        }
    }
</style>
<div class="login-banner">
    <div class="wrapper">
        <span class="text">PASSWORD </span>
        <span class="text text-color">RECOVERY</span>
    </div>
</div>
`;
