export default `
<style>
    .login-banner {
        background: url('/minio/banners/desktop_01.png');
        background-size: cover;
        height: 184px;
        position: relative;
        width: 100%;
    }

    .shadow {
        position: absolute;
        bottom: 0;
        background: linear-gradient(180deg, rgba(20, 21, 24, 0.00) 0%, rgba(20, 21, 24, 0.60) 100%);
        height: 50%;
        width: 100%;
    }

    @media (min-width: 1024px) {
        .login-banner {
            background: url('/minio/banners/desktop_01.png');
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
    <div class="shadow"></div>
</div>
`;
