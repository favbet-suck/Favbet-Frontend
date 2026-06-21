## Responsible Gambling
- [Components](#components)
  - [Limits](#limits)
  - [RealityCheck](#realitycheck)
  - [ResponsibleGambling](#responsiblegambling)
  - [SelfExclusion](#selfexclusion)
- [Hooks](#hooks)
  - [useLimits](#uselimits)

### Components
#### Limits
Draws limit form and confirm dialog after form submission
* `type` - *limit*,
* `config`:
  * `type` - string, mandatory field, defines limit form type(*depositLimit*, *betLimit*, *lossLimit*),
  * `currency` - string, currency for limit (default *EUR*)

#### RealityCheck
Draws form for reality check
* `type` - *reality-check*

#### ResponsibleGambling
Draws responsible gambling lobby page
* `type` - *responsible-gambling*,
* `config`:
  * `blocks` - array, defines order and items of lobby blocks. Blocks: *exclusionLimit*, *limits*, *realityCheck*

#### SelfExclusion
Draws exclusion form and confirm dialog after form submission.
If config not defined draws periods that stored in constant `EXCLUSION_PERIODS`;
* `type` - *self-exclusion*,
* `config`:
  * `excludedPeriods` - array, list of periods that should be excluded from default `EXCLUSION_PERIODS` (default `[]`),
  * `includedPeriods` - array, list of periods that should be included from default `EXCLUSION_PERIODS` (default `[]`)

### Hooks
#### useLimits
Takes as arguments limit type(*depositLimit*, *betLimit*, *lossLimit*, *timeLimit*, *exclusionLimit*) and default limit data. 
Then send socket for limit data. Returns array with first item limit data object and second - `saveLimit` function.
