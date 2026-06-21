# ESLint Config

Directory contains ESLint configuration.


## Rules

### simple-import-sort

This plugin imposes strict sorting rules upon imports and exports. All info can be found in plugin readme https://github.com/lydell/eslint-plugin-simple-import-sort/, but I'd like to mention a few key moments of this plugin's configuration.

#### Just RUN `eslint --fix`
Plugin DOES NOT show what exactly is wrong with imports - just run `eslint --fix` and it'll do the job (the same philosophy as with prettier).

Also, you'll need to set your IDE to run `eslint --fix` on save if you want maximum automation. In Webstorm it's done here: File | Settings | Languages & Frameworks | JavaScript | Code Quality Tools | ESLint.

#### Configuration - groups

* Read [Custom grouping](https://github.com/lydell/eslint-plugin-simple-import-sort/#custom-grouping)
* Groups is an array of arrays (groups).
* Between each group this plugin inserts empty line.
* Each import is matched through ALL patterns in all groups.
  * The pattern that matches highest number of characters wins.
  * If matched length is equal - then first matched pattern is taken.
  * The imports are sorted according to the regex pattern position in config.
  * If several imports match same pattern they are sorted alphabetically within that pattern.
  * This is critically important to understand if you need to modify those patterns or their order.
* Side effect imports are prefixed with zero-code Unicode character `\u0000` for the sake of sorting only, this character is not present in actual code. Side effect imports are the ones like this: `import '@namespace/common'`.
* Type imports have `\u0000` prepended to the end for the sorting.
* Unmatched imports are moved to the end in a separate group.
* Because all the patterns in our config start with `^` they don't match side effect imports, which start with `\u0000`.
* For info on regular expressions I recommend consulting this [Quick Reference](https://www.regular-expressions.info/refquick.html) and site as a whole.
