module.exports = {
  ci: {
    upload: {
      target: 'lhci',
      serverBaseUrl: 'https://lighthouse.betinvest.me',
      token: 'ddf939d1-f19d-4cb9-99e1-c3f20010a0cf'
      // admin token cr8RBlG4pvTkYWZHeVVqSUlQDkoJKyCmo9M1LZxD
    },
    assert: {
      assertions: {
        'categories:performance': [
          'warn',
          {
            aggregationMethod: 'optimistic',
            minScore: 0.7
          }
        ],
        'categories:accessibility': [
          'warn',
          {
            aggregationMethod: 'warn',
            minScore: 0.6
          }
        ],
        'categories:seo': ['warn', { minScore: 0.8 }],
        'categories:best-practices': ['warn', { minScore: 0.7 }]
      }
    }
  }
};
