const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = (middlewares, devServer) => {
  let cookie;

  const isUseAltEndpoints = process.env.IS_USE_ALT_ENDPOINTS === 'true';

  const altSocketEndpoint = process.env.ALT_SOCKET_ENDPOINT || '/connection';
  const altBulletEndpoint = process.env.ALT_BULLET_ENDPOINT || '/stream';
  const altEndpointPrefix = process.env.ALT_ENDPOINT_PREFIX || '/rest';

  const handlePHPSESSID = createProxyMiddleware({
    target: process.env.IS_MOCK_BACKEND_ENABLED
      ? process.env.MOCK_PROXY_TARGET
      : process.env.PROXY_TARGET,
    changeOrigin: true,
    secure: false,
    cookieDomainRewrite: process.env.PROXY_DOMAIN,
    onProxyRes: (proxyRes) => {
      const proxy = proxyRes;
      const cookies = proxy.headers['set-cookie'] || [];
      const PHPSESSID = cookies.find((i) => i.includes('PHPSESSID')) || '';

      if (PHPSESSID) {
        proxy.headers['set-cookie'] = [
          ...cookies.filter((i) => !i.includes('PHPSESSID')),
          PHPSESSID.split(' ')
            .filter(
              (item) =>
                !['Secure', 'Path', 'Domain'].find((i) => item.includes(i))
            )
            .join(' ')
            .concat(' Path=/;')
        ];
      }
      cookie = proxy.headers['set-cookie'];
    }
  });

  // need validate PHPSESSID
  devServer.app.use(
    isUseAltEndpoints
      ? `${altEndpointPrefix}/sports/live/count`
      : '/service/lineout/live/count',
    handlePHPSESSID
  );
  devServer.app.use(
    isUseAltEndpoints
      ? `${altEndpointPrefix}/user/save`
      : '/accounting/api/saveuser',
    handlePHPSESSID
  );

  devServer.app.use(
    isUseAltEndpoints
      ? `${altEndpointPrefix}/timezone/set/`
      : '/bets/timezone/set/',
    createProxyMiddleware({
      target: process.env.IS_MOCK_BACKEND_ENABLED
        ? process.env.MOCK_PROXY_TARGET
        : process.env.PROXY_TARGET,
      changeOrigin: true,
      secure: false,
      cookieDomainRewrite: process.env.PROXY_DOMAIN,
      onProxyRes: (proxyRes) => {
        const proxy = proxyRes;
        const cookies = proxy.headers['set-cookie'] || [];
        const TZ = cookies.find((i) => i.includes('TZ')) || '';

        proxy.headers['set-cookie'] = [
          ...cookies.filter((i) => !i.includes('TZ')),
          TZ.split(' ')
            .filter(
              (item) =>
                !['Secure', 'Path', 'Domain'].find((i) => item.includes(i))
            )
            .join(' ')
            .concat(' Path=/;')
        ];
        cookie = proxy.headers['set-cookie'];
      }
    })
  );

  const socketProxyOptions = {
    changeOrigin: true,
    ws: true,
    // logLevel: 'debug',
    secure: false,
    onProxyReqWs: (proxyReq, req, socket) => {
      socket.on('error', console.log);
      if (cookie) {
        proxyReq.setHeader('set-cookie', cookie);
      }
    }
  };

  const bulletPath = isUseAltEndpoints ? altBulletEndpoint : '/bullet';

  devServer.app.use(
    createProxyMiddleware([bulletPath], {
      target: process.env.IS_MOCK_BACKEND_ENABLED
        ? process.env.MOCK_PROXY_TARGET
        : process.env.PROXY_TARGET,
      ...socketProxyOptions
    })
  );

  const socketPath = isUseAltEndpoints ? altSocketEndpoint : '/socket';

  devServer.app.use(
    createProxyMiddleware([socketPath], {
      target: process.env.PROXY_TARGET_SOCKET,
      ...socketProxyOptions
    })
  );

  // defaults
  const defaultProxyPaths = [
    '/user',
    '/frontend_api',
    /^\/\w{2}\/frontend_api/,
    '/service/lineout/frontend_api2',
    '/head_groups',
    '/accounting',
    '/eaccounting',
    '/bets',
    '/service/lineout/live/calendar/events',
    '/ihub',
    '/game',
    '/sitePages',
    '/adm-gw01',
    '/bet-limits',
    '/favtv',
    '/announcements',
    '/pankeeper',
    '/isw',
    '/static/media',
    '/static/games/picture',
    '/static/teaser',
    '/minio',
    '/static/shop',
    '/crm_proxy',
    '/ihub-sw',
    '/service',
    '/plex',
    '/cimages'
  ];

  if (isUseAltEndpoints) {
    defaultProxyPaths.push(altEndpointPrefix);
  }

  devServer.app.use(
    defaultProxyPaths,
    createProxyMiddleware({
      target: process.env.IS_MOCK_BACKEND_ENABLED
        ? process.env.MOCK_PROXY_TARGET
        : process.env.PROXY_TARGET,
      secure: false,
      changeOrigin: true
    })
  );

  // devServer.app.use(
  //   ['/adm-gw01'],
  //   createProxyMiddleware({
  //     target: 'https://ua13.prod.bid',
  //     secure: false,
  //     changeOrigin: true
  //   })
  // );
  return middlewares;
};
