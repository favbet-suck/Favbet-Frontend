import { useEffect, useState } from 'react';
import FacebookLogin from 'react-facebook-login/dist/facebook-login-render-props';
import { GoogleOAuthProvider, useGoogleLogin } from '@react-oauth/google';
import { ethers } from 'ethers';

const TelegramLogin = () => {
  useEffect(() => {
    window.onTelegramAuth = function (user) {
      console.log('Telegram data:');
      console.log(user);
    };

    const script = document.createElement('script');
    script.src = 'https://telegram.org/js/telegram-widget.js?22';
    script.async = true;
    script.setAttribute('data-telegram-login', 'JajaWeatherBot');
    script.setAttribute('data-size', 'large');
    script.setAttribute('data-userpic', 'false');
    script.setAttribute('data-onauth', 'onTelegramAuth(user)');
    document.getElementById('telegram-login-container').appendChild(script);
  }, []);

  return <div id="telegram-login-container" />;
};

const TwitchLogin = () => {
  const clientId = 'xm5ppx73fokbzwf5zw2al1pl426w0c'; // az0t7t7kbyel559fi05fzn5x0owlti
  const redirectUri = `${window.location.origin}/auth/twitch/callback`;
  const scope = 'user:read:email';

  const handleLogin = () => {
    const twitchAuthUrl = `https://id.twitch.tv/oauth2/authorize?client_id=${clientId}&redirect_uri=${encodeURIComponent(
      redirectUri
    )}&response_type=token&scope=${scope}`;

    const width = 500;
    const height = 600;
    const left = window.innerWidth / 2 - width / 2;
    const top = window.innerHeight / 2 - height / 2;

    const popup = window.open(
      twitchAuthUrl,
      'TwitchLogin',
      `width=${width},height=${height},left=${left},top=${top}`
    );

    const popupTick = setInterval(() => {
      if (!popup || popup.closed) {
        clearInterval(popupTick);
        return;
      }

      try {
        const url = new URL(popup.location);
        if (url.hash) {
          clearInterval(popupTick);
          popup.close();

          const params = new URLSearchParams(url.hash.replace('#', ''));
          const accessToken = params.get('access_token');
          console.log('Twitch token:');
          console.log(accessToken);
        }
      } catch (error) {
        console.error(error);
      }
    }, 500);
  };

  return (
    <div>
      <button
        style={{
          background: '#6441a5',
          cursor: 'pointer',
          padding: 12,
          border: 'none',
          borderRadius: 8
        }}
        onClick={handleLogin}
      >
        Login with Twitch
      </button>
    </div>
  );
};

const TikTokLogin = () => {
  const clientKey = 'awvwnu0wewotcjge';
  const redirectUri = `${window.location.origin}/auth/tiktok/callback`;
  const scope = 'user.info.basic';

  const handleLogin = () => {
    const tiktokAuthUrl = `https://www.tiktok.com/auth/authorize/?client_key=${clientKey}&scope=${scope}&response_type=code&redirect_uri=${encodeURIComponent(
      redirectUri
    )}`;

    const width = 500;
    const height = 600;
    const left = window.innerWidth / 2 - width / 2;
    const top = window.innerHeight / 2 - height / 2;

    const popup = window.open(
      tiktokAuthUrl,
      'TikTokLogin',
      `width=${width},height=${height},left=${left},top=${top}`
    );

    const popupTick = setInterval(() => {
      if (!popup || popup.closed) {
        clearInterval(popupTick);
        return;
      }

      try {
        const url = new URL(popup.location);
        if (url.searchParams.has('code')) {
          clearInterval(popupTick);
          const code = url.searchParams.get('code');
          popup.close();
          console.log('Tiktok code:');
          console.log(code);
        }
      } catch {
        console.error;
      }
    }, 500);
  };

  return (
    <div>
      <button
        style={{
          background: '#ff0050',
          cursor: 'pointer',
          padding: 12,
          border: 'none',
          borderRadius: 8
        }}
        onClick={handleLogin}
      >
        Login with TikTok
      </button>
    </div>
  );
};

const DiscordLogin = () => {
  const clientId = '1306675666804277309'; // cKdAdSf8i8i9O7XbvmTDi6xY0Piqi7GF
  const redirectUri = `${window.location.origin}/auth/discord/callback`; // Replace with your redirect URI

  const handleLogin = () => {
    const discordAuthUrl = `https://discord.com/api/oauth2/authorize?client_id=${clientId}&redirect_uri=${encodeURIComponent(
      redirectUri
    )}&response_type=token&scope=identify`;

    const width = 500;
    const height = 600;
    const left = window.innerWidth / 2 - width / 2;
    const top = window.innerHeight / 2 - height / 2;

    const popup = window.open(
      discordAuthUrl,
      'DiscordLogin',
      `width=${width},height=${height},left=${left},top=${top}`
    );

    const popupTick = setInterval(() => {
      if (!popup || popup.closed) {
        clearInterval(popupTick);
        return;
      }

      try {
        const url = new URL(popup.location);
        if (url.hash) {
          clearInterval(popupTick);
          popup.close();

          const params = new URLSearchParams(url.hash.replace('#', ''));
          const accessToken = params.get('access_token');
          console.log('accessToken discord');
          console.log(accessToken);
        }
      } catch (error) {
        console.error(error);
      }
    }, 500);
  };

  return (
    <button
      style={{
        background: '#5865F2',
        cursor: 'pointer',
        padding: 12,
        border: 'none',
        borderRadius: 8
      }}
      onClick={handleLogin}
    >
      Login with Discord
    </button>
  );
};

function MetaMaskLogin() {
  const [account, setAccount] = useState(null);
  const [approvalStatus, setApprovalStatus] = useState(null);

  const handleMetaMaskLogin = async () => {
    if (window.ethereum) {
      try {
        // Request account access if needed
        await window.ethereum.request({ method: 'eth_requestAccounts' });

        // Get the connected account
        const provider = new ethers.BrowserProvider(window.ethereum);
        const signer = await provider.getSigner();
        const accountAddress = await signer.getAddress();

        setAccount(accountAddress);
        console.log('Connected account:', accountAddress);

        // Request a message from the backend to sign
        // const response = await fetch(
        //   'http://localhost:5000/get-signature-message',
        //   {
        //     method: 'POST',
        //     headers: {
        //       'Content-Type': 'application/json'
        //     },
        //     body: JSON.stringify({ account: accountAddress })
        //   }
        // );

        const result = {
          message: 'Random message from BE',
          success: true
        };

        if (result.success) {
          // User signs the message using MetaMask
          const signedMessage = await signer.signMessage(result.message);

          console.log('accountAddress:');
          console.log(accountAddress);
          console.log('message:');
          console.log(result.message);
          console.log('signedMessage:');
          console.log(signedMessage);
        } else {
          setApprovalStatus('Failed to get message for signing.');
        }
      } catch (error) {
        console.error('MetaMask login failed:', error);
        setApprovalStatus('MetaMask login failed.');
      }
    } else {
      alert(
        'MetaMask is not installed. Please install MetaMask and try again.'
      );
    }
  };

  return (
    <div>
      <button
        onClick={handleMetaMaskLogin}
        style={{
          background: '#f4841f',
          cursor: 'pointer',
          padding: 12,
          border: 'none',
          borderRadius: 8
        }}
      >
        {account ? `Connected: ${account}` : 'Login with MetaMask'}
      </button>
      {approvalStatus && <p>{approvalStatus}</p>}
    </div>
  );
}

function GoogleLogin() {
  const login = useGoogleLogin({
    onSuccess: (tokenResponse) => {
      console.log('GoogleLogin token:');
      console.log(tokenResponse);
    }
  });

  return (
    <button
      onClick={login}
      style={{
        background: '#50c7c7',
        cursor: 'pointer',
        padding: 12,
        border: 'none',
        borderRadius: 8
      }}
    >
      Login with Google
    </button>
  );
}

function SocialLogin() {
  const facebookAppId = '586045810555991';
  const googleClientId =
    '845769419689-g9r5mp1uu4mpg542e3f2pupoa5ti82sm.apps.googleusercontent.com';

  const handleFacebookResponse = (response) => {
    if (response.accessToken) {
      console.log('Facebook Token:');
      console.log(response);
    } else {
      console.log('Facebook login failed');
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 16,
        alignItems: 'center',
        padding: 24
      }}
    >
      <FacebookLogin
        appId={facebookAppId}
        autoLoad={false}
        fields="name,email,picture"
        callback={handleFacebookResponse}
        render={(renderProps) => (
          <button
            onClick={renderProps.onClick}
            style={{
              background: '#1877F2',
              cursor: 'pointer',
              padding: 12,
              border: 'none',
              borderRadius: 8
            }}
          >
            Login with FB
          </button>
        )}
      />
      <GoogleOAuthProvider clientId={googleClientId}>
        <GoogleLogin />
      </GoogleOAuthProvider>
      <MetaMaskLogin />
      <DiscordLogin />
      <TwitchLogin />
      <TikTokLogin />
      <TelegramLogin />
    </div>
  );
}

export default SocialLogin;
