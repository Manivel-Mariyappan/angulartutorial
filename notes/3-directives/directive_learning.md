<table>
<tr>
<td valign="top" width="200">

**Topics**

- [What is a Directive](#what-is-a-directive)
- [Built-in Attribute Directives](#built-in-attribute-directives)
- [Built-in Structural Directives](#built-in-structural-directives)
- [Custom Attribute Directive](#custom-attribute-directive)
- [Custom Structural Directive](#custom-structural-directive)

</td>
<td valign="top">

## What is a Directive

> **Definition:** A directive is a class that adds extra behavior to an HTML element.

There are three types:

| Type | What it does | Example |
|------|--------------|---------|
| **Component** | A directive **with its own HTML** | `<app-child />` |
| **Attribute directive** | Changes how an element **looks or behaves** | `[ngClass]`, `[ngStyle]` |
| **Structural directive** | **Adds or removes** elements from the page | `*ngIf`, `*ngFor` |

## Built-in Attribute Directives

> **Definition:** Angular's ready-made directives that change how an element **looks or behaves** (like `ngClass`, `ngStyle`).

- **`[ngClass]`**: adds a CSS class when its condition is `true`.
- **`[ngStyle]`**: sets styles from values.

### Example

**directive-learning.scss**

```scss
.red { color: red; }
.big { font-size: 24px; }
```

**directive-learning.ts**

```typescript
@Component({
  selector: 'app-directive-learning',
  imports: [NgClass, NgStyle],
  templateUrl: './directive-learning.html',
  styleUrl: './directive-learning.scss',
})
export class DirectiveLearning {
  isError: boolean = true;
  isLarge: boolean = false;
  textColor: string = 'blue';
}
```

**directive-learning.html**

```html
<!-- ngClass -->
<p [ngClass]="{ 'red': isError, 'big': isLarge }">ngClass</p>

<!-- ngStyle -->
<p [ngStyle]="{ 'color': textColor }">ngStyle</p>
```

- **ngClass**: `isError` is `true`, so `red` is added. `isLarge` is `false`, so `big` is not added.
- **ngStyle**: the text is **blue**, from `textColor`.

## Built-in Structural Directives

> **Definition:** Angular's ready-made directives that **add or remove** elements from the page (like `*ngIf`, `*ngFor`, `*ngSwitch`).

- **`*ngIf`**: shows the element only when the condition is `true`.
- **`*ngFor`**: repeats the element for each item in a list.
- **`[ngSwitch]`**: shows one element out of many, based on a value.
- The `*` means "this directive adds or removes the element".
- Today, `@if`, `@for` and `@switch` are preferred, but you will still see these in older projects.

### Example

**directive-learning.ts**

```typescript
@Component({
  selector: 'app-directive-learning',
  imports: [NgIf, NgFor, NgSwitch, NgSwitchCase, NgSwitchDefault],
  templateUrl: './directive-learning.html',
})
export class DirectiveLearning {
  isLoggedIn: boolean = true;
  fruits: string[] = ['Apple', 'Banana', 'Mango'];
  role: string = 'admin';
}
```

**directive-learning.html**

```html
<!-- *ngIf -->
<p *ngIf="isLoggedIn; else loginMsg">Welcome back!</p>
<ng-template #loginMsg>
  <p>Please log in.</p>
</ng-template>

<!-- *ngFor -->
<ul>
  <li *ngFor="let fruit of fruits; let i = index">{{ i + 1 }}. {{ fruit }}</li>
</ul>

<!-- ngSwitch -->
<div [ngSwitch]="role">
  <p *ngSwitchCase="'admin'">You are an Admin</p>
  <p *ngSwitchCase="'user'">You are a User</p>
  <p *ngSwitchDefault>Unknown role</p>
</div>
```

- `*ngIf` shows **Welcome back!**. If `isLoggedIn` was `false`, it would show **Please log in.**
- `*ngFor` shows **1. Apple, 2. Banana, 3. Mango**.
- `ngSwitch` shows **You are an Admin**.

## Custom Attribute Directive

> **Definition:** Your own directive that changes how an element **looks or behaves**, like highlighting it.

- Create a class with `@Directive` and a `selector` in `[ ]`.
- `ElementRef` gives you the HTML element the directive is on.
- Add the selector to any element to use it.

### Example

**highlight.directive.ts**

```typescript
@Directive({
  selector: '[appHighlight]',
})
export class HighlightDirective {
  constructor(private el: ElementRef) {
    this.el.nativeElement.style.backgroundColor = 'yellow';
  }
}
```

**directive-learning.ts**

```typescript
@Component({
  selector: 'app-directive-learning',
  imports: [HighlightDirective],
  templateUrl: './directive-learning.html',
})
export class DirectiveLearning {}
```

**directive-learning.html**

```html
<p appHighlight>I am highlighted</p>
<p>I am normal</p>
```

- `appHighlight` is added to the first `<p>`, so its background becomes **yellow**.
- The second `<p>` does not have it, so it stays normal.

## Custom Structural Directive

> **Definition:** Your own directive that decides whether an element is **added or removed** from the page.

- `TemplateRef`: the HTML the directive is on.
- `ViewContainerRef`: the place where that HTML is added or removed.
- `createEmbeddedView()` **adds** it. `clear()` **removes** it.

### Example

A simple `*appShow` directive: it shows the element when the value is `true`, and removes it when `false`.

**show.directive.ts**

```typescript
@Directive({
  selector: '[appShow]',
})
export class ShowDirective {
  constructor(
    private template: TemplateRef<any>,
    private container: ViewContainerRef,
  ) {}

  @Input() set appShow(value: boolean) {
    if (value) {
      this.container.createEmbeddedView(this.template); // show
    } else {
      this.container.clear(); // remove
    }
  }
}
```

**directive-learning.ts**

```typescript
@Component({
  selector: 'app-directive-learning',
  imports: [ShowDirective],
  templateUrl: './directive-learning.html',
})
export class DirectiveLearning {
  isVisible: boolean = true;
}
```

**directive-learning.html**

```html
<p *appShow="isVisible">Hello, I am visible!</p>
<button (click)="isVisible = !isVisible">Show / Hide</button>
```

- `isVisible` is `true`, so the message is shown.
- Click the button: `isVisible` becomes `false`, so `clear()` removes the message.
- Click again: it becomes `true`, so `createEmbeddedView()` shows it again.

</td>
</tr>
</table>
