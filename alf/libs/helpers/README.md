# Helpers

- [API Endpoints](#api-endpoints)
  - [ENDPOINTS (API_ENDPOINTS)](#endpoints-api_endpoints)
  - [ALT_ENDPOINTS](#alt_endpoints)
  - [Creating ALT_ENDPOINTS for a Package](#creating-alt_endpoints-for-a-package)
  - [pathToUrl Utility](#pathtourl-utility)
  - [Usage Examples](#usage-examples)

## Endpoints

The library provides two sets of endpoint constants and a utility function for dynamic URL generation.

**Key Differences between original and alt endpoints:**

| API_ENDPOINTS                                 | ALT_ENDPOINTS                |
| --------------------------------------------- | ---------------------------- |
| `/service/pds/v1/users/sign_in`               | `/rest/auth/login`           |
| `/service/nc/v1/messages/get`                 | `/rest/messages/details`     |
| `/service/segmentation/v3/users/get-segments` | `/rest/users/segments`       |
| `/accounting/api/crm_roxy/getbonuslist`       | `/rest/bonuses/getbonuslist` |

### Creating ALT_ENDPOINTS for a Package

Some packages may need to use different API endpoints than the default ones. This is achieved through the ALT_ENDPOINTS mechanism, which allows packages to override endpoint definitions while maintaining the same API structure.

#### Overview

When `IS_USE_ALT_ENDPOINTS=true` is set, webpack automatically replaces all imports of `@namespace/endpoints` with a package-specific `altEndpoints.js` file. This allows packages to use different API paths (e.g., `/rest/*` instead of `/service/*`) without modifying shared library code.

#### Step-by-Step Guide

**1. Create the altEndpoints file**

Create a file at `packages/{package-name}/src/constants/altEndpoints.js`:

```javascript
const ALT_ENDPOINTS = {
  CMS: {
    BATCH: {
      SSR: '/rest/public/info',
      CSR: '/rest/public/content/info'
    },
    TRANSLATIONS: {
      SSR: '/rest/public/translations/:lang',
      CSR: '/rest/public/content/translations/:lang'
    },
    // ... other CMS endpoints
  },
  USER: {
    AUTH_USER: '/rest/auth/login',
    GET_SEGMENTS: '/rest/users/segments',
    // ... other USER endpoints
  },
  // ... other endpoint groups
};

export default ALT_ENDPOINTS;
export { ALT_ENDPOINTS as ENDPOINTS };
```

**2. Match the structure**

The `ALT_ENDPOINTS` object must match the structure of the default `ENDPOINTS` from `libs/helpers/src/constants/endpoints.ts`. Key requirements:

- **Same top-level keys**: `CMS`, `USER`, `PLEX`, `SPORTS`, `PAYMENTS`, etc.
- **Same nested structure**: Maintain the same object hierarchy
- **Same property names**: Use identical keys for all endpoints
- **Parameter placeholders**: Use `:paramName` syntax for dynamic parameters (e.g., `:lang`, `:userId`)

**3. Configure environment variable**

Add to your package's `.env.development` and `.env.production` files:

```bash
IS_USE_ALT_ENDPOINTS=true
```

**4. Verify webpack configuration**

The webpack config automatically handles the endpoint replacement:

```javascript
// config/webpack/webpack.config.cjs
const ALT_ENDPOINTS = clientEnv.IS_USE_ALT_ENDPOINTS === 'true';

const endpointsPath = ALT_ENDPOINTS
  ? path.resolve('./src/constants/altEndpoints.js')  // Package-specific
  : path.resolve(__dirname, '../../libs/helpers/src/constants/endpoints.ts'); // Default

// Webpack alias replacement
resolve: {
  alias: {
    '@namespace/endpoints': endpointsPath
  }
}
```

**5. Export requirements**

Your `altEndpoints.js` must export both:

```javascript
export default ALT_ENDPOINTS;           // For direct import
export { ALT_ENDPOINTS as ENDPOINTS };  // For @namespace/endpoints imports
```

This ensures compatibility with both import styles:
- `import ENDPOINTS from '@namespace/endpoints'`
- `import { ENDPOINTS } from '@namespace/endpoints'`

#### Structure Examples

**Simple endpoint (string):**
```javascript
GAMES_LIST: '/rest/public/games'
```

**Endpoint with parameters:**
```javascript
TRANSLATIONS: {
  SSR: '/rest/public/translations/:lang',
  CSR: '/rest/public/content/translations/:lang'
}
```

**Nested endpoint groups:**
```javascript
PLEX: {
  SITE_SETTINGS: '/rest/content/:platform/:lang/settings',
  FEED_CATEGORIES: '/rest/content/:platform/:lang/feeds/:feedName/categories',
  FEED_CATEGORY: '/rest/content/:platform/:lang/feeds/:feedName/categories/:categoryId'
}
```

**Complex nested structure:**
```javascript
CASINO: {
  LIVE_DATA: {
    GAMES: '/rest/casino/live/games/online_stats',
    JACKPOTS: '/rest/casino/live/jackpots/current'
  },
  SUGGESTER_GAMES: {
    RECOMMENDED: '/rest/casino/suggester/recommended',
    RECENTLY_PLAYED: '/rest/casino/suggester/recently_played'
  }
}
```

#### Important Notes

1. **Complete coverage**: You should include all endpoints used by your package. Missing endpoints will fall back to the default, which may cause incorrect API calls.

2. **Parameter names**: Keep parameter names consistent with the default endpoints (e.g., `:lang`, `:platform`, `:userId`) to ensure `pathToUrl` works correctly.

3. **Proxy configuration**: When using alt endpoints, ensure your development proxy includes the `/rest` path (handled automatically in `setupProxy.cjs`).

4. **Static folder name**: When `IS_USE_ALT_ENDPOINTS=true`, the static folder name changes from `alfFrontStatic` to `app_static` in production builds.

5. **Testing**: Set `IS_USE_ALT_ENDPOINTS=false` in test setup files if you want to use default endpoints in tests.

#### Reference Implementation

See `packages/favbetuacom/src/constants/altEndpoints.js` for a complete reference implementation covering all endpoint groups.

### pathToUrl Utility

Dynamic URL builder that interpolates parameters into path templates.

**Function Signature:**

```typescript
pathToUrl(path: string, params: Record<string, string | number | undefined>): string
```

**How it works:**

1. Converts number parameters to strings
2. Filters out undefined values
3. Uses `path-to-regexp` library to compile path template
4. Replaces `:parameter` placeholders with actual values
5. Returns original path on error (graceful degradation)

### Usage Examples

#### Basic Endpoint Usage

```typescript
import { ENDPOINTS } from 'helpers';

// Simple endpoint without parameters
const segmentsUrl = ENDPOINTS.USER.GET_SEGMENTS;
// Result: '/service/segmentation/v3/users/get-segments'
```

#### Dynamic URLs with pathToUrl

```typescript
import { pathToUrl, ENDPOINTS, ALT_ENDPOINTS } from 'helpers';

// Single parameter
const translationsUrl = pathToUrl(ENDPOINTS.CMS.TRANSLATIONS.SSR, {
  lang: 'uk'
});
// Result: '/public/translations/uk'
```

#### SSR vs CSR Endpoints

```typescript
import { ENDPOINTS } from 'helpers';

const {
  CSR, // '/public/batch'
  SSR // '/adm-gw01/public/batch'
} = ENDPOINTS.CMS.BATCH;

// Choose based on environment
const batchUrl = typeof window === 'undefined' ? SSR : CSR;
```
