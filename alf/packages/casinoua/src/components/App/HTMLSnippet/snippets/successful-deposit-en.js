export default `
<style>
    .wrapper {
        position: relative;
        background: url("/minio/deposit-content-page/background-min.png");
        background-position: 50%;
        background-size: cover;
        width: 100vw;
        height: 100vh;
    }
    .general-img.mobile {
        display: none;
    }
    .general-img.desktop {
        height: 80vh;
        left: 50%;
        transform: translateX(-50%);
    }
    .general-img {
        position: absolute;
        bottom: 0;
    }
    .container {
        position: absolute;
        bottom: 40px;
        left: 50%;
        transform: translateX(-50%);
        width: 350px;
    }
    .button {
        width: 100%;
        border-color: var(--btn_primary_border_color_1);
        color: var(--btn_primary_txt_color_4);
        border-radius: 100px;
        border: 1px solid var(--btn_primary_border_color_4);
        background: var(--btn_primary_bg_color_4);
        font-size: var(--b-font-size-xl);
        height: 50px;
        padding: var(--b-spacing-s) var(--b-spacing-m);
        cursor: pointer;
        font-size: 18px;
        font-style: normal;
        font-weight: 600;
        line-height: normal;
    }
    .button:hover {
        background: var(--btn_primary_bg_hover_4);
        color: var(--btn_primary_txt_hover_4);
    }
    .support-section {
        display: flex;
        align-items: center;
        justify-content: center;
        column-gap: var(--b-spacing-s);
        padding: var(--b-spacing-s);
        height: 40px;
        margin-top: 40px;
        cursor: pointer;
    }
    .support-section > span {
        width: max-content;
        font-size: 12px;
        font-style: normal;
        font-weight: 400;
        line-height: normal;
        color: var(--po_accent_color_1);
    }
    .close {
        position: absolute;
        display: flex;
        justify-content: center;
        align-items: center;
        right: 32px;
        top: 32px;
        height: 30px;
        width: 30px;
        border-radius: 15px;
        background: var(--bg_color_6);
        opacity: 0.7;
    }
    .close:hover {
        opacity: 1;
    }

    @media (max-width: 374px) {
        .container {
            width: calc(350px - 44px);
        }
    }

    @media (max-width: 1023px) {
        .general-img.desktop {
            display: none;
        }
        .general-img.mobile {
            display: block;
            left: 0;
            width: 100%;
        }
    }

    @media (max-width: 1120px) and (min-height: 1120px) {
        .general-img.desktop {
            height: 65vh;
        }
    }

    @media only screen and (orientation: landscape) and (max-height: 700px) {
        .container {
            display: flex;
            align-items: center;
            gap: 40px;
            bottom: 30px;
            right: 30px;
            width: auto;
            transform: none;
            max-width: 500px;
         }

         .support-section {
            margin-top: 0;
         }
 
         .close {
             top: 16px;
             right: 16px;
         }
 
         .mobile {
             display: none !important;
         }
 
         .desktop {
             display: flex !important;
             height: 100vh !important;
         }
     }
</style>
<div class="wrapper">
    <img class="general-img desktop" src="/minio/deposit-content-page/desk-en-min.png" alt="" />
    <img class="general-img mobile" src="/minio/deposit-content-page/mob-en-min.png" alt="" />
    <div class="container">
        <a href='/' id='button' onclick="getPath()" style="width: 100%;"><button class="button">THE GAME IS BEGINNING</button></a>
        <div onclick="window.ShowSupport()" class="support-section">
            <img src="/minio/deposit-content-page/chatbubble.png" alt="" />
            <span>Support 24/7</span>
        </div>
    </div>
    <a href="/" class="close" onclick="removeOverflowHidden()">
        <img width="16px" height="16px" src="/minio/deposit-content-page/close.svg" alt="Close" />
    </a>
</div>
<script>
    function setPageHeight() {
        const wrapper = document.querySelector(".wrapper");
        wrapper.style.height = window.innerHeight + "px";
    }
    function setOverflowHidden() {
        document.body.style.overflow = "hidden";
    }

const getPathForRedirect = (key) => {
  const storedData = window.sessionStorage.getItem(key);
  if (storedData) {
    const { returnPath, verify } = JSON.parse(storedData);
    const currentTime = new Date().getTime();
    if (returnPath && verify) {
      return returnPath;
    }
  }
  return '/personal-office/profile/data?redirect=docs';
};

function removeOverflowHidden() {
    document.body.style.overflow = "";
    window.sessionStorage.removeItem('PLAYED_GAME_PATH');
}

function getPath() {
        const redirectPath = getPathForRedirect('PLAYED_GAME_PATH');
        const button = document.getElementById('button');
        button.href = redirectPath;
        document.body.style.overflow = "";
        window.sessionStorage.removeItem('PLAYED_GAME_PATH');
    }

    window.addEventListener("resize", () => setPageHeight());
    setPageHeight();
    setOverflowHidden();
</script>
`;
