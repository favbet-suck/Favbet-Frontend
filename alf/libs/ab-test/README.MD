## AB-TEST

### Types of AB-tests:
- FETests
- ABSegments
- ABTests

## FETests

FETests run entirely in the front-end. Variants are selected randomly based on configured weights and stored in both the application store and a cookie (`FE_TEST_COOKIE`).

- **useInitFETests(config)**: Initializes all tests from **feTests** config in **otherSettings**.
- **useFETest(testName) ➞ string**: Returns the assigned variant name for the given test from store.
- **useSetCustomFETest(testName)**: Returns a callback to set additional FETest from different places or conditions (not on init).

### Example

```tsx
import React from 'react';
import { useFETest, useSetCustomFETest } from '@yourorg/ab-test';

const Header = () => {
  const setHeaderVariant = useSetCustomFETest('new-header');

  useEffect(() => {
    setHeaderVariant();
  }, []);
};
```
---

## AB Segments

Segments allow grouping users into custom cohorts for targeted experiences or logging. You can configure a Segment for user in the BackOffice in the Segmentation section.

- **useInitABSegments()**: Fetches the list of user segments.
- **useABSegments(prefix, logActionType)**: Returns included variant for current user and logAction callback.

### API

- **getSegmentsList()**: Return segment list.
- **addUserToSegment(segmentName)**: Assigns user to segment.

### Example

```tsx
import { useABSegments } from '@yourorg/ab-test';
import { LOG_ACTIONS } from '@yourorg/analytics';

const BonusBanner = () => {
  const { includedVariant, logAction } = useABSegments('bonus_type', LOG_ACTIONS.BONUS_TYPE);

  React.useEffect(() => {
    if (includedVariant) {
      logAction({ userId: 516238182 });
    }
  }, [includedSegment]);
};
```

---

## ABTests

AB Tests are managed via Segmentation service.

### UI in BackOffice is absent, so you can config it only by cURL !

- **useGenerateABTestDeviceId()**: Ensures a unique device ID is stored in `LOCAL_STORAGE_KEYS.AB_TEST_DEVICE_ID`.
- **useInitABTests()**: Takes **abTest** from **otherSettings** and initializes those that have the **isAddOnPageInit** parameter.
- **useABTest(testName)**: : Returns the given test from store.
- **useSetCustomABTest(abTestName)**: : Returns a callback to set additional FETest from different places or conditions (not on init).

### Example

```ts
const currentDeviceId = getLocalStorageValue(
  LOCAL_STORAGE_KEYS.AB_TEST_DEVICE_ID
);

useEffect(() => {
  const fetchABTests = async () => {
    const abTests = await getABTest(currentDeviceId);
    setCurrentABTests(abTests?.data);
  };

  fetchABTests();
}, [currentDeviceId, pathname]);

const currentABTestsGroup = currentABTests.find(
  (test) => test?.name === 'abtest-open-lobby'
)?.group;
```

---
