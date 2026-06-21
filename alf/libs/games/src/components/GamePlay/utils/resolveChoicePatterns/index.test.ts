import { resolveChoicePatterns } from '.';

describe('resolveChoicePatterns', () => {
  let mathRandomSpy: jest.SpyInstance;

  beforeEach(() => {
    jest.resetModules();
    mathRandomSpy = jest.spyOn(Math, 'random').mockReturnValue(0.5);
  });

  afterEach(() => {
    mathRandomSpy.mockRestore();
  });

  const inputHTML = `
      <html>
        <head>
          <link href="/styles/[theme|default].css">
          <script>
            console.log("[do|not] touch this");
          </script>
        </head>
        <body>
          <p>This is a [test|demo] paragraph.</p>
          <div>[option1|option2]</div>
        </body>
      </html>`;

  test.each([
    {
      input: 'Play [now|later|soon]!',
      expected: 'Play later!',
      description: 'should pick the middle option from a flat group'
    },
    {
      input: '[Play now|[Slot|Game|Cards] review]',
      expected: 'Game review',
      description: 'should pick the middle nested option'
    },
    {
      input: 'Try [this|that|other] and [win|win jackpot]!',
      expected: 'Try that and win jackpot!',
      description: 'should pick middle options from multiple groups'
    },
    {
      input: 'No brackets here.',
      expected: 'No brackets here.',
      description: 'should return unchanged string if no brackets'
    },
    {
      input: 'This is a [broken|example',
      expected: 'This is a [broken|example',
      description: 'should return malformed string'
    },
    {
      input: 'Choose [a b|c]]]]]|d]',
      expected: 'Choose c]]]]|d]',
      description: 'should return malformed string'
    },
    {
      input: 'This is an empty [] test',
      expected: 'This is an empty  test',
      description: 'should return empty group'
    },
    {
      input: inputHTML,
      expected: `
      <html>
        <head>
          <link href="/styles/[theme|default].css">
          <script>
            console.log("[do|not] touch this");
          </script>
        </head>
        <body>
          <p>This is a demo paragraph.</p>
          <div>option2</div>
        </body>
      </html>`,
      description: 'should not process <link> and <script> content'
    }
  ])('$description', ({ input, expected }) => {
    expect(resolveChoicePatterns(input)).toBe(expected);
  });
});
