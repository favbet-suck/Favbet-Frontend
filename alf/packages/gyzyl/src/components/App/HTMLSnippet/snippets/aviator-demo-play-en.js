export default `
           <style>
.container {
  background: #ffffff;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-bottom: 64px;;
}

.logo {
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  position: relative;
  margin: 70px 0 24px;
}

.logo img {
  position: absolute;
}

.logo span {
  font-family: Roboto Condensed;
  font-size: 32px;
  line-height: 37px;
  display: flex;
  align-items: center;
  text-align: center;
  color: #140474;
  z-index: 1;
}

.logo span:nth-child(2) {
  text-transform: uppercase;
  font-weight: bold;
}

 .airplane {
  display: flex;
  justify-content: center;
  align-items: flex-end;
  height: 600px;
  max-width: 1282px;
  width: 100%;
  background: url(/images/snippetsMedia/aviator/airplane-desktop.gif) no-repeat center;
  margin: 0 auto;
  z-index: 1;
}

.buttonWrapper {
  font-family: Roboto Condensed;
  font-style: normal;
  font-weight: bold;
  font-size: 14px;
  line-height: 16px;
  text-transform: uppercase;
  margin-bottom: 42px;
}

.buttonWrapper a:hover {
  cursor: pointer;
  opacity: 0.8;
}

.play {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 8px;
  width: 400px;
  height: 50px;
  background: #DA1A32;
  border-radius: 2px;
  color: #FFFFFF;
}

.demo {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 400px;
  height: 50px;
  border: 1px solid #DA1A32;
  box-sizing: border-box;
  border-radius: 2px;
  color: #DA1A32;
}

/* tablet */
@media (min-width: 480px) and (max-width: 1023px) {
  .logo {
    margin: 70px 0 16px;
  }

  .logo img {
    height: 122px;
  }
  
  .logo span:nth-child(3) {
    font-size: 21px;
    line-height: 26px;
  }
  
  .airplane {
    max-width: 600px;
    background: url(/images/snippetsMedia/aviator/airplane-tablet.gif) no-repeat center;
    background-size: contain;
  }
  
  .buttonWrapper {
    margin-bottom: 60px;
  }
}

/* mobile */
@media (max-width: 479px) {
  .container {
    padding-bottom: 0;
  }

  .logo {
    margin: 48px 0 16px;
  }

  .logo img {
    height: 100px;
  }
  
  .logo span {
    font-size: 16px;
    line-height: 19px;
  }
  
  .airplane {
    max-width: 375px;
    height: 375px;
    background: url(/images/snippetsMedia/aviator/airplane-tablet.gif) no-repeat center;
    background-size: contain;
  }
  
  .buttonWrapper {
    margin-bottom: 24px;
  }
  
  .buttonWrapper a {
    width: 343px;
    height: 40px;
  }
}

    </style>
    <div class="container">
      <div class="logo">
        <img src="/images/snippetsMedia/aviator/watermark.svg" alt="Aviator"></a> 
        <span>Aviator</span>
        <span>new kind of social multiplayer</span>
      </div>
      <div class="airplane">
        <div class="buttonWrapper">
          <a class="play" href="" id="play">Play Now</a>
          <a class="demo" href="" id="demo">Demo</a>
        </div>
      </div>
      
      <script>
          var playUrlMob = 'casino/launch/spribe/aviator-mobile/?playMode=real';
          var demoUrlMob = 'casino/launch/spribe/aviator-mobile/?playMode=demo';
          var playUrl = 'casino/show-game/spribe/aviator/?playMode=real';
          var demoUrl = 'casino/show-game/spribe/aviator/?playMode=demo';
            getLink = function(url) {
              var pathname = window.location.href;
              pathname = pathname.replace(/aviator/, url);
              pathname = pathname.replace(/\\/$/, '');
              window.location.href = pathname.toString();
            };

           isMobileAndTablet = function() {
              let check = false;
              (function(a){if(/(android|bb\\d+|meego).+mobile|avantgo|bada\\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\\.(browser|link)|vodafone|wap|windows ce|xda|xiino|android|ipad|playbook|silk/i.test(a)||/1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\\-(n|u)|c55\\/|capi|ccwa|cdm\\-|cell|chtm|cldc|cmd\\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\\-s|devi|dica|dmob|do(c|p)o|ds(12|\\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\\-|_)|g1 u|g560|gene|gf\\-5|g\\-mo|go(\\.w|od)|gr(ad|un)|haie|hcit|hd\\-(m|p|t)|hei\\-|hi(pt|ta)|hp( i|ip)|hs\\-c|ht(c(\\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\\-(20|go|ma)|i230|iac( |\\-|\\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\\/)|klon|kpt |kwc\\-|kyo(c|k)|le(no|xi)|lg( g|\\/(k|l|u)|50|54|\\-[a-w])|libw|lynx|m1\\-w|m3ga|m50\\/|ma(te|ui|xo)|mc(01|21|ca)|m\\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\\-2|po(ck|rt|se)|prox|psio|pt\\-g|qa\\-a|qc(07|12|21|32|60|\\-[2-7]|i\\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\\-|oo|p\\-)|sdk\\/|se(c(\\-|0|1)|47|mc|nd|ri)|sgh\\-|shar|sie(\\-|m)|sk\\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\\-|v\\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\\-|tdg\\-|tel(i|m)|tim\\-|t\\-mo|to(pl|sh)|ts(70|m\\-|m3|m5)|tx\\-9|up(\\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\\-|your|zeto|zte\\-/i.test(a.substr(0,4))) check = true;})(navigator.userAgent||navigator.vendor||window.opera);
              return check;
            };

           document.getElementById('play').onclick = function(e) {
              e.preventDefault();
              getLink(isMobileAndTablet() && window.innerWidth <= 1024 ? playUrlMob : playUrl);
              return false;
           }

           document.getElementById('demo').onclick = function(e) {
             e.preventDefault();
             getLink(isMobileAndTablet() && window.innerWidth <= 1024 ? demoUrlMob : demoUrl);
             return false;
           }
        </script>
    </div>
  `;
