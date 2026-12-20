## 1. What are the ways to apply CSS styles in HTML?

- **Inline:** use the `style` attribute inside the tag.
- **Internal:** use a `<style>` tag inside `<head>`.
- **External:** link a `.css` file with the `<link>` tag.

```html
<!-- Inline -->
<p style="color: red;">Hello</p>
```

```html
<!-- Internal -->
<head>
  <style>
    p { color: blue; }
  </style>
</head>
```

```html
<!-- External -->
<head>
  <link rel="stylesheet" href="style.css">
</head>
```

## 2. What is the Box Model?

Every element is a box made of four layers. Remember **CPBM** from the inside out: **C**ontent, **P**adding, **B**order, **M**argin.

```text
+---------------------------+
| Margin (outer space)      |
|  +---------------------+  |
|  | Border              |  |
|  |  +---------------+  |  |
|  |  | Padding       |  |  |
|  |  |  +---------+  |  |  |
|  |  |  | Content |  |  |  |
|  |  |  +---------+  |  |  |
|  |  +---------------+  |  |
|  +---------------------+  |
+---------------------------+
```

- **Content:** the actual text or image, with its `width` and `height`.
- **Padding:** space between the content and the border.
- **Border:** the line that surrounds the padding.
- **Margin:** space outside the border, between this element and others.

## 3. What are the different types of CSS selectors?

- **Element selector:** `p { color: red; }`
- **Class selector:** `.className { color: blue; }`
- **ID selector:** `#idName { color: green; }`
- **Universal selector:** `* { margin: 0; padding: 0; }`

## 4. What is the difference between `display: none` and `visibility: hidden`?

- **`display: none`:** removes the element completely from the layout. It takes no space.
- **`visibility: hidden`:** the element is invisible, but it still takes up its space.

## 5. What is `z-index` in CSS?

`z-index` controls the stacking order of overlapping elements. A higher value is placed on top. It only works on positioned elements (`position` other than `static`).

## 6. What are the different `position` values in CSS?

| Position | Behavior |
| --- | --- |
| `relative` | Positioned relative to its normal position. |
| `absolute` | Positioned relative to the nearest positioned ancestor. |
| `fixed` | Positioned relative to the viewport. It stays in place while scrolling. |
| `sticky` | Acts like `relative`, but sticks in place after the scroll reaches a set point. |

## 7. What is `display: flex`?

Flexbox makes it easy to align, space and lay out the items inside a container.

```css
.container {
  display: flex;
  gap: 1rem;
}
```

## 8. How do you horizontally center a div?

**Using `margin: auto`** (the div needs a set width):

```css
.box {
  width: 300px;
  margin: 0 auto;
}
```

**Using Flexbox** (centers the child inside a parent):

```css
.parent {
  display: flex;
  justify-content: center;
}
```

## 9. What is Responsive Web Design (RWD)? How do you use media queries?

Responsive Web Design makes web pages look good on all devices, from phones to desktops. Media queries apply styles based on the screen size.

```css
@media screen and (min-width: 768px) {
  body {
    background: lightblue;
  }
}
```

## 10. What is the difference between padding and margin?

- **Padding:** space inside the element, between the content and the border.
- **Margin:** space outside the element, between its border and other elements.

## 11. What are pseudo-classes and pseudo-elements?

- **Pseudo-classes** style an element based on its state, such as `:hover`.
- **Pseudo-elements** style a part of an element, such as `::before` and `::after`. They create a virtual part with `content`.

```css
p:hover {
  color: red;
}

p::before {
  content: "👉 ";
}

p::after {
  content: " 👈";
}
```

## 12. What is the difference between inline, block and inline-block?

| Type | Behavior |
| --- | --- |
| `inline` | Flows within the text. No control over width or height. |
| `block` | Takes the full width and starts on a new line. |
| `inline-block` | Flows like inline, but lets you set the width and height. |

## 13. What is the difference between `px`, `em`, `rem` and `%`?

| Unit | Meaning |
| --- | --- |
| `px` | Fixed pixels. |
| `em` | Relative to the parent's font size. |
| `rem` | Relative to the root font size (`html`). |
| `%` | Relative to the parent container. |

## 14. What is SCSS?

SCSS (Sassy CSS) is a CSS preprocessor. It extends regular CSS with extra features that make styles easier to write and maintain. SCSS is part of Sass (Syntactically Awesome Stylesheets).

Key features:

- **Variables:** store a value and reuse it across the CSS.
- **Nesting:** nest selectors inside other selectors.
- **Mixins:** reusable chunks of CSS.
- **Functions and operations:** perform calculations.

```scss
$brand: #6366f1;

.card {
  padding: 1rem;

  h3 {
    color: $brand;
  }
}
```

## 15. What is the difference between CSS and SCSS?

| CSS | SCSS |
| --- | --- |
| The browser can read it directly. | It must be compiled into CSS before use. |
| No variables, nesting or mixins. | Supports variables, nesting and mixins. |
| Repetitive, so little code reuse. | Mixins and functions allow reusable code. |
| Harder to maintain large projects. | Easier to manage large projects. |

## 16. What is `calc()` in CSS?

`calc()` lets you do calculations inside CSS values.

```css
.sidebar {
  width: calc(100% - 50px);
}
```

## 17. What is the viewport in CSS?

The viewport is the visible area of a web page in the browser window. It excludes toolbars, scrollbars and developer tools. Its size changes with the device (mobile, tablet, desktop and so on).

Viewport units are relative to the viewport size:

| Unit | Meaning |
| --- | --- |
| `vh` (viewport height) | 1vh = 1% of the viewport height. |
| `vw` (viewport width) | 1vw = 1% of the viewport width. |
| `vmin` | 1% of the smaller dimension (width or height). |
| `vmax` | 1% of the larger dimension (width or height). |

```css
.hero {
  height: 100vh;
  font-size: 4vw;
}
```
