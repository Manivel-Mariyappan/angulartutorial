## 1. What are the key differences between HTML4 and HTML5?

- **Doctype:** HTML5 uses `<!DOCTYPE html>` (much simpler). HTML4 needed long declarations.
- **Multimedia:** HTML5 supports `<audio>` and `<video>` natively. HTML4 needed plugins such as Flash.
- **Semantic elements:** HTML5 added tags like `<header>`, `<footer>`, `<article>` and more.
- **APIs:** HTML5 adds APIs for offline storage, geolocation, drag and drop and more.

## 2. What are semantic elements in HTML5?

Semantic elements describe their meaning to browsers and developers.

- `<header>`: top section of a page or article.
- `<footer>`: bottom section.
- `<nav>`: navigation links.
- `<section>`: a thematic grouping of content.
- `<article>`: independent, self-contained content (e.g. a blog post).
- `<aside>`: sidebar or related, side content.

**Purpose:** better SEO, accessibility and code readability.

```html
<header>
  <h1>My Blog</h1>
  <nav>
    <a href="/">Home</a>
    <a href="/about">About</a>
  </nav>
</header>

<main>
  <article>
    <h2>Post title</h2>
    <p>Post content...</p>
  </article>
  <aside>Related links</aside>
</main>

<footer>© 2026 My Blog</footer>
```

## 3. Differentiate inline and block-level elements.

| Inline elements | Block-level elements |
| --- | --- |
| `<span>`, `<a>`, `<strong>`, `<img>`, `<label>`, `<input>`, `<b>` | `<div>`, `<p>`, `<h1>`–`<h6>`, `<section>`, `<article>`, `<header>`, `<footer>`, `<ul>`, `<ol>`, `<form>`, `<table>` |
| Flow within the text. They do not start on a new line. | Start on a new line and take the full width of their parent. |

```text
🎯 Memory Trick – Words vs Paragraphs
Inline = words in a sentence: they sit side by side.
Block = paragraphs: each one starts on a new line.
```

## 4. What is the purpose of the `<meta>` tag?

The `<meta>` tag gives metadata about the HTML document. It is not shown on the page.

- `charset="UTF-8"`: sets the character encoding.
- `name="description"`: describes the page for search engines (SEO).
- `name="keywords"`: lists keywords. Search engines use it much less today.

```html
<meta charset="UTF-8">
<meta name="description" content="Learn HTML5 basics">
```

## 5. What are HTML attributes?

Attributes give extra information about an element. They are placed inside the opening tag.

- Examples: `href`, `src`, `alt`, `class`, `id`.

```html
<a href="https://angular.dev">Angular docs</a>
```

## 6. Explain `id`, `class` and `alt`.

- **`id`:** a unique identifier for one element. Use it only once per page.
- **`class`:** groups many elements for styling or JavaScript. It can be reused.
- **`alt`:** alternative text for an image. It helps accessibility and SEO.

```html
<img src="logo.png" alt="Company Logo" id="logo" class="brand">
```

## 7. What are global attributes?

Global attributes can be used on any HTML element.

- `class`, `id`, `title` (tooltip text), `style` (inline CSS), `hidden` (hides the element).

```html
<p title="Important note" hidden>This is hidden.</p>
```

## 8. What is the DOM?

- **Definition:** the Document Object Model is a programming interface for HTML and XML documents. It represents the page as a tree of objects.
- **Purpose:** JavaScript uses it to read and change the content, structure and styles of a page while it runs.

```js
const title = document.getElementById('logo');
title.classList.add('highlight');
```
