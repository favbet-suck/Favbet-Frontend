# alf-uikit

This package/repository is based on our design system https://www.figma.com/file/YcaTX8Ns4scBN480qAt6Xz/DS-Phoenix---Favbet-3.0?node-id=0%3A1

It contains different atoms and molecules from our design system, which can be used anywhere

>**Don't import from "common" lib it breaks tests**

### Changes to this package can be implemented only with designers approve. And only using atoms from the design system

## Package structure:

- ```theme``` contains all css atoms.
- ```bosons.css``` stores all non-color constants like - spacings, font-sizes, borders, shadows and others.
- ```theme.css``` stores all color mappings, the main palette is stored in partner theme files.
- ```palette.css``` example of main palette of partner, works in storybook.
- ```components``` contains all atoms and molecules in React implementation.
- ```hooks``` additional hooks like ```useOnClickOutside```

# Uikit prop schema

All required for correct working component props (for example: value for input is very strong prop and need too), must be added to `PropTypes` and excluded from rest, other we can spread and don't use `propTypes` for invisible props.

```
const Button = ({ children, type, className = '', ...rest }) => (
  <button {...rest} className={`${styles[type]} ${className}`}>{children}</button>
);

Button.propTypes = {
  children: PropTypes.node,
  type: PropTypes.oneOf(['a', 'b'])
};
```

# Uikit storybook

## How start
`yarn storybook` inside uikit package running server on port 6006

## How create docs

`build-storybook` create docs folder inside uikit package with index.html doc

## How write story
For example u can open `uikit/src/components/Button/index.stories.js`.

### The main thing to remember, in the story of the new atom, you must implement all possible use cases of it.

### Step 1
Default export of story (look down) show info in docs view and sidebar https://prnt.sc/t5ixox
in `title` u write `'Design System|Button'` `|` split name for subgroup in sidebar story list. For now we are keep `Design System|${Component}`. Then will split for groups like a inputs, dropdowns for else...

```javascript
export default {
  title: 'Design System|Button',
  component: Button,
  parameters: {
    componentSubtitle: 'Use for display all buttons like items views'
  }
};
```
### Step 2
All story must be as export components. In the example below you can see 3 story, first story is "Default, Common, Main" view of component. Keep just 1 render with default props or better props for show what is it. Then write all possible view for show what component can in all most used cases. In button below we are show `ButtonView` possible button view props ui, and `ButtonSizes` possible button sizes. All story expect first can have a description in next format: `ButtonView.story = { parameters: { docs: { storyDescription: 'List of views available' } } };`. Naming of story takes from export component name `ButtonView` => `Button View`, course keep naming is normaly please :).

```javascript
export const ButtonDefault = () => (
  <StorySmallContent>
    <Button onClick={() => alert('click')} value="Button Default" />
  </StorySmallContent>
);

export const ButtonView = () => (
  <StorySmallContent>
    <Button value="Button primaryFull" view="primaryFull" />
    <Br />
    <Button value="Button primaryDashed" view="primaryDashed" />
    <Br />
    <Button value="Button primary" view="primary" />
  </StorySmallContent>
);

ButtonView.story = {
  parameters: { docs: { storyDescription: 'List of views available' } }
};

export const ButtonSizes = () => (
  <>
    <Button value="full" size="full" />
    <Br />
    <Button value="mega" size="mega" />
    <Br />
    <Button value="large" size="large" />
  </>
);

ButtonSizes.story = {
  parameters: { docs: { storyDescription: 'Button have some sizes, by default button is full' } }
};

```
### Step 3
In docs we are show prop table. Need create `.propTypes` for you component with valid types. Also u can write comment to some prop (look down) and this comment will show in table https://prnt.sc/t5jsl9.

```javascript
Button.propTypes = {
  /**
   * used only with icon
   */
  label: PropTypes.node,
  view: PropTypes.oneOf(['primaryFull', 'primaryDashed', 'primary', 'secondaryIcon', 'specialButton', 'primaryOutline']).isRequired,
  type: PropTypes.string.isRequired,
  /**
   * button width property
   */
  size: PropTypes.oneOf(['full', 'mega', 'large', 'small', 'normal', 'mini', 'tiny']).isRequired,
  className: PropTypes.string,
  icon: PropTypes.node,
  iconPosition: PropTypes.oneOf(['left', 'right']),
  value: PropTypes.node,
  disabled: PropTypes.bool,
  onClick: PropTypes.func
};
```

## Keep story up to date
When u already have stories file and add some props to component, do not be lazy and add story for this new prop if that makes sense.
