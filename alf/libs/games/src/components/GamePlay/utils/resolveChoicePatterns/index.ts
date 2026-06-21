/**
 * Parses a string and replaces all square bracket-based choice groups
 * with a randomly selected option from each group.
 * ignores <script> and <link> content
 *
 * Example:
 * "[Play now|[Slot|Game] review]" → "Game review"
 *
 * @param html - html string containing choice groups in square brackets.
 * @returns html string with all choice groups replaced randomly.
 */
export const resolveChoicePatterns = (input: string) => {
  if (!input.includes('[')) {
    return input;
  }

  const optionGroupMatcher = /\[[^[\]]*\]/g;

  const scriptTagRegex = /<script[^>]*>[\s\S]*?<\/script>/gi;
  const linkTagRegex = /<link[^>]*>/gi;

  const fullMatchIndex = 0;
  const scriptTagsContent = [...input.matchAll(scriptTagRegex)].map(
    (m) => m[fullMatchIndex]
  );
  const linkTagsContent = [...input.matchAll(linkTagRegex)].map(
    (m) => m[fullMatchIndex]
  );

  let htmlOutput = input;

  // create placeholders for skipping random choice processing in "while" loop
  scriptTagsContent.forEach((tag, i) => {
    htmlOutput = htmlOutput.replace(tag, `__SCRIPT_TAG_${i}__`);
  });
  linkTagsContent.forEach((tag, i) => {
    htmlOutput = htmlOutput.replace(tag, `__LINK_TAG_${i}__`);
  });

  while (optionGroupMatcher.test(htmlOutput)) {
    htmlOutput = htmlOutput.replace(optionGroupMatcher, (group) => {
      const rawChoiceText = group.slice(1, -1);
      const wordOptions = rawChoiceText.split('|');
      const randomWordIndex = Math.floor(Math.random() * wordOptions.length);
      return wordOptions[randomWordIndex];
    });

    // reset regex search for parent brackets iteration
    optionGroupMatcher.lastIndex = 0;
  }

  // restore script and link content for htmlOutput
  scriptTagsContent.forEach((tag, i) => {
    htmlOutput = htmlOutput.replace(`__SCRIPT_TAG_${i}__`, tag);
  });
  linkTagsContent.forEach((tag, i) => {
    htmlOutput = htmlOutput.replace(`__LINK_TAG_${i}__`, tag);
  });

  return htmlOutput;
};
