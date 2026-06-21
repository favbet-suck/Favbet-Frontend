## Segments

This package contains a logic of user segmentation. This feature implies that's we get a list of segments from CMS, we collect different user data, and then filter segments which characterize this particular user. 

Main API which anyone can use is `useUserSegmentsIncludes` hook, it returns callback, you can put array of segment names in it, and get back bool value - does some of segments includes to segments of current user. 

Also for debugging segmentation, we write few values to localStorage. `USER_SEGMENTS_FILTER` - object with filter values, `USER_SEGMENTS_ALL` - array of normalized segments `USER_SEGMENTS` - user segments.

- [Constants](#constants)
- [Hooks](#hooks)
- [Utils](#utils)

### Constants
  * `SEGMENT_FIELDS` - map of all segment fields names which used for filtration, `userGroup`, `balanceFrom` ets.
  * `SEGMENT_TECH_FIELDS` - segments fields which do not used for filtration like `segmentName`, id ets.
  * `ALL_VALUE` - a constant that means that the value is suitable for everyone
  * `LIST_SEGMENT_FIELDS_MAP` - variable which map segment list values, with segment list properties. For example `countries` property, and `showForCountries` property. Used in `isInList` property.
  * `REGISTRATION_TYPES` - possible `registration` values in segment.


### Hooks
  * `useGetUserSegments` - hook with collect data for filtration. It contains few effects which listen to user store and few other stores, take data there and put in `getNewUserSegments` util which filters all segments, and return segments for this particular user.
  * `useUserSegmentsIncludes` - hook which return callback, callback take feature segments list and return bool value - does user segments includes some of feature segments.

### Utils
  * `getNewUserSegments` - function which take `segments` array and `userFilter` object, and return array of segments for this user.
  * `isInList` - function for handling array segment fields, like `languages` or `countries`, it takes `segmentValue` - value from segment, `filterValue` - value from `userFilter`, `key` - name of field, `segment` - full segment object. Function check field like `showForCountries`, and compare `segmentValue` and `filterValue`.
  * `normalizeSegments` - used in cms lib, for normalizing segments that we get in site settings request, it skip unnecessary fields, add ALL values where it's possible
