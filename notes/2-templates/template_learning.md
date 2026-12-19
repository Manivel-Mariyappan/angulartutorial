<table>
<tr>
<td valign="top" width="200">

**Topics**

- [Binding Text, Properties and Attributes](#binding-text-properties-and-attributes)
- [Event Listeners](#event-listeners)
- [Two-way Binding](#two-way-binding)
- [Control Flow](#control-flow)
- [Pipes](#pipes)
- [ng-template](#ng-template)
- [ng-container](#ng-container)
- [Template Variables](#template-variables)

</td>
<td valign="top">

## Binding Text, Properties and Attributes

> **Definition:** Binding connects values from the `.ts` file to the HTML, so the page shows and uses those values.

- **Interpolation `{{ }}`**: shows a value as **text** on the page.
- **Property binding `[property]`**: sets a **DOM property** of an element (like `src`, `disabled`, `value`).
- **Attribute binding `[attr.name]`**: sets an **HTML attribute** that has no DOM property (like `aria-label`, `colspan`).
- **Class binding `[class.name]`**: adds the CSS class when the value is `true`, removes it when `false`.
- **Style binding `[style.name]`**: sets one CSS style from a value (like `color`, `width`).
- **Method in interpolation `{{ method() }}`**: calls a method from the `.ts` file and shows what it returns.
- **Ternary `? :`**: picks one of two values based on a condition: `condition ? valueIfTrue : valueIfFalse`.

### Example

**template-learning.ts**

```typescript
export class TemplateLearning {
  userName: string = 'John';
  imageUrl: string = 'profile.jpg';
  isDisabled: boolean = true;
  label: string = 'Close button';
  isActive: boolean = true;
  textColor: string = 'red';

  getGreeting(): string {
    return 'Welcome, ' + this.userName;
  }
}
```

**template-learning.html**

```html
<!-- Interpolation -->
<p>Hello {{ userName }}</p>

<!-- Property binding -->
<img [src]="imageUrl" />
<button [disabled]="isDisabled">Save</button>

<!-- Attribute binding -->
<button [attr.aria-label]="label">X</button>

<!-- Class binding -->
<p [class.active]="isActive">I am active</p>

<!-- Style binding -->
<p [style.color]="textColor">I am red</p>

<!-- Method in interpolation -->
<p>{{ getGreeting() }}</p>

<!-- Ternary -->
<p>Status: {{ isActive ? 'Active' : 'Inactive' }}</p>
```

- `{{ userName }}` shows **Hello John**.
- `[src]` and `[disabled]` set the element's properties from the `.ts` values.
- `[attr.aria-label]` sets the `aria-label` attribute, because it is not a DOM property.
- `[class.active]` adds the `active` class because `isActive` is `true`.
- `[style.color]` makes the text red, from `textColor`.
- `{{ getGreeting() }}` calls the method and shows **Welcome, John**.
- The ternary shows **Status: Active**, because `isActive` is `true`. If it was `false`, it would show **Inactive**.

## Event Listeners

> **Definition:** An event listener runs a method when the user does something, like clicking or typing.

- **Event binding `(event)`**: runs a method when something happens (like `click`, `input`, `keyup`).
- **`$event`**: the event object. Use it to get details, like what the user typed.
- **Key events `(keyup.enter)`**: runs only when a specific key is pressed.

### Example

**template-learning.ts**

```typescript
export class TemplateLearning {
  message: string = '';
  typedText: string = '';

  onClick(): void {
    this.message = 'Button clicked!';
  }

  onType(event: Event): void {
    this.typedText = (event.target as HTMLInputElement).value;
  }

  onEnter(): void {
    this.message = 'Enter pressed!';
  }
}
```

**template-learning.html**

```html
<!-- Click event -->
<button (click)="onClick()">Click Me</button>

<!-- $event -->
<input (input)="onType($event)" placeholder="Type here" />
<p>You typed: {{ typedText }}</p>

<!-- Key event -->
<input (keyup.enter)="onEnter()" placeholder="Press Enter" />

<p>{{ message }}</p>
```

- `(click)` runs `onClick()` when the button is clicked.
- `(input)` sends `$event` to `onType()`, which reads what the user typed.
- `(keyup.enter)` runs `onEnter()` only when the **Enter** key is pressed.

## Two-way Binding

> **Definition:** Two-way binding keeps a value in the `.ts` file and the page in sync. When one changes, the other changes too.

- **Two-way binding `[( )]`**: the value goes **both ways**. Change it in the `.ts` file and the page updates. Change it on the page and the `.ts` value updates.
- **`[(ngModel)]`**: two-way binding for form inputs. Needs `FormsModule` in `imports`.
- `[( )]` is called **"banana in a box"**: `[]` is property binding and `()` is event binding together.

### Example

**template-learning.ts**

```typescript
@Component({
  selector: 'app-template-learning',
  imports: [FormsModule],
  templateUrl: './template-learning.html',
})
export class TemplateLearning {
  userName: string = 'John';

  reset(): void {
    this.userName = '';
  }
}
```

**template-learning.html**

```html
<input [(ngModel)]="userName" />
<p>Hello {{ userName }}</p>

<button (click)="reset()">Reset</button>
```

- Type in the input, and `userName` changes, so **Hello ...** changes too (page → `.ts`).
- Click **Reset**, and `userName` becomes empty, so the input clears too (`.ts` → page).

## Control Flow

> **Definition:** Control flow decides **what** HTML to show: show or hide it, repeat it, or pick one option.

- **`@if` / `@else`**: shows HTML only when a condition is `true`.
- **`@for`**: repeats HTML for each item in a list. `track` tells Angular how to tell items apart. `@empty` shows when the list is empty.
- **Built-in `@for` variables**:

  | Variable | Meaning |
  |----------|---------|
  | `$index` | Position of the item (starts from `0`) |
  | `$count` | Total number of items |
  | `$first` | `true` for the first item |
  | `$last` | `true` for the last item |
  | `$even` | `true` when `$index` is even |
  | `$odd` | `true` when `$index` is odd |
- **`@switch` / `@case`**: shows one block out of many, based on a value. `@default` shows when nothing matches.

### Example

**template-learning.ts**

```typescript
export class TemplateLearning {
  isLoggedIn: boolean = true;
  fruits: string[] = ['Apple', 'Banana', 'Mango'];
  role: string = 'admin';

  users: { id: number; name: string }[] = [
    { id: 1, name: 'John' },
    { id: 2, name: 'Sara' },
    { id: 3, name: 'Ravi' },
  ];
}
```

**template-learning.html**

```html
<!-- @if -->
@if (isLoggedIn) {
  <p>Welcome back!</p>
} @else {
  <p>Please log in.</p>
}

<!-- @for -->
<ul>
  @for (fruit of fruits; track fruit) {
    <li>{{ fruit }}</li>
  } @empty {
    <li>No fruits</li>
  }
</ul>

<!-- @for with array of objects, track by id, and $index -->
<ul>
  @for (user of users; track user.id) {
    <li>{{ $index + 1 }}. {{ user.name }}</li>
  }
</ul>

<!-- @for with all built-in variables -->
<ul>
  @for (user of users; track user.id) {
    <li [class.highlight]="$even">
      {{ $index + 1 }} of {{ $count }}: {{ user.name }}
      @if ($first) { (first) }
      @if ($last) { (last) }
    </li>
  }
</ul>

<!-- @switch -->
@switch (role) {
  @case ('admin') {
    <p>You are an Admin</p>
  }
  @case ('user') {
    <p>You are a User</p>
  }
  @default {
    <p>Unknown role</p>
  }
}
```

- `@if` shows **Welcome back!** because `isLoggedIn` is `true`.
- `@for` shows a list: **Apple, Banana, Mango**. If `fruits` was empty, it would show **No fruits**.
- The `users` list shows **1. John, 2. Sara, 3. Ravi**.
  - `track user.id` uses the unique `id` to tell each user apart.
  - `$index` is `0, 1, 2`, so `$index + 1` shows `1, 2, 3`.
- The second `users` list shows:
  - **1 of 3: John (first)**
  - **2 of 3: Sara**
  - **3 of 3: Ravi (last)**
  - `$even` adds the `highlight` class to John and Ravi (index `0` and `2`).
- `@switch` shows **You are an Admin** because `role` is `'admin'`.

## Pipes

> **Definition:** A pipe changes how a value **looks** on the page, like making text capital or formatting a date.

- **Pipe `|`**: changes how a value **looks** on the page, without changing the value in the `.ts` file.
- **Pipe with options `| pipe: option`**: some pipes take extra settings after `:`.
- **Chaining `| pipe1 | pipe2`**: use more than one pipe, left to right.
- Built-in pipes must be added to `imports` (like `UpperCasePipe`, `DatePipe`, `CurrencyPipe`).

| Pipe | What it does | Example output |
|------|--------------|----------------|
| `uppercase` | All capital letters | `JOHN` |
| `lowercase` | All small letters | `john` |
| `titlecase` | First letter of each word capital | `John Doe` |
| `date` | Formats a date | `Dec 19, 2026` |
| `currency` | Formats money | `$1,500.00` |
| `percent` | Shows as percentage | `25%` |
| `number` | Formats numbers / decimals | `3.14` |
| `json` | Shows an object as JSON (good for debugging) | `{ "id": 1 }` |

### Example

**template-learning.ts**

```typescript
@Component({
  selector: 'app-template-learning',
  imports: [
    UpperCasePipe, LowerCasePipe, TitleCasePipe,
    DatePipe, CurrencyPipe, PercentPipe, DecimalPipe, JsonPipe,
  ],
  templateUrl: './template-learning.html',
})
export class TemplateLearning {
  name: string = 'john doe';
  today: Date = new Date();
  price: number = 1500;
  score: number = 0.25;
  pi: number = 3.14159;
  user: { id: number; name: string } = { id: 1, name: 'John' };
}
```

**template-learning.html**

```html
<!-- Text pipes -->
<p>{{ name | uppercase }}</p>
<p>{{ name | lowercase }}</p>
<p>{{ name | titlecase }}</p>

<!-- Pipes with options -->
<p>{{ today | date: 'dd/MM/yyyy' }}</p>
<p>{{ price | currency: 'INR' }}</p>
<p>{{ score | percent }}</p>
<p>{{ pi | number: '1.0-2' }}</p>

<!-- Chaining -->
<p>{{ today | date: 'fullDate' | uppercase }}</p>

<!-- json -->
<pre>{{ user | json }}</pre>
```

- `uppercase` / `lowercase` / `titlecase` show **JOHN DOE**, **john doe**, **John Doe**.
- `date: 'dd/MM/yyyy'` shows today's date like **19/12/2026**.
- `currency: 'INR'` shows **₹1,500.00**.
- `percent` turns `0.25` into **25%**.
- `number: '1.0-2'` keeps at most 2 decimals: **3.14**.
- Chaining formats the date first, then makes it capital: **SATURDAY, DECEMBER 19, 2026**.
- `json` shows the `user` object as text, useful for checking data.

### Pure and Impure Pipes

> **Definition:** A **pure** pipe runs again only when its input value is **replaced** with a new one. An **impure** pipe runs again **every time** Angular checks the page.

| | Pure (default) | Impure |
|---|----------------|--------|
| Setting | `pure: true` | `pure: false` |
| Runs again when | the value is replaced with a new one | every change detection |
| Sees `push()` into an array? | ❌ No | ✅ Yes |
| Speed | Fast | Slower |

**count-pure.pipe.ts**

```typescript
@Pipe({ name: 'countPure' })
export class CountPurePipe implements PipeTransform {
  transform(items: string[]): number {
    return items.length;
  }
}
```

**count-impure.pipe.ts**

```typescript
@Pipe({ name: 'countImpure', pure: false })
export class CountImpurePipe implements PipeTransform {
  transform(items: string[]): number {
    return items.length;
  }
}
```

**template-learning.ts**

```typescript
@Component({
  selector: 'app-template-learning',
  imports: [CountPurePipe, CountImpurePipe],
  templateUrl: './template-learning.html',
})
export class TemplateLearning {
  fruits: string[] = ['Apple', 'Banana'];

  addWithPush(): void {
    this.fruits.push('Mango');
  }

  addWithNewArray(): void {
    this.fruits = [...this.fruits, 'Mango'];
  }
}
```

**template-learning.html**

```html
<p>Pure count: {{ fruits | countPure }}</p>
<p>Impure count: {{ fruits | countImpure }}</p>

<button (click)="addWithPush()">Add with push</button>
<button (click)="addWithNewArray()">Add with new array</button>
```

- At start, both show **2**.
- Click **Add with push**: the same array changes. Impure shows **3**, but pure still shows **2**, because the array was not replaced.
- Click **Add with new array**: a new array is made, so **both** update.

## ng-template

> **Definition:** `<ng-template>` holds HTML that is **not shown** until you tell Angular to show it.

- **`<ng-template #name>`**: write some HTML once and give it a name. It is hidden by default.
- **`*ngTemplateOutlet="name"`**: shows that template. You can show it in many places.
- **`@if ... else`**: show the template when a condition is `false`.
- **Passing data `context`**: send values into the template. `let-x` receives them.

### Example

**template-learning.ts**

```typescript
@Component({
  selector: 'app-template-learning',
  imports: [NgTemplateOutlet],
  templateUrl: './template-learning.html',
})
export class TemplateLearning {
  isLoading: boolean = true;
}
```

**template-learning.html**

```html
<!-- 1. Hidden: this will NOT show by itself -->
<ng-template #greeting>
  <p>Hello from template!</p>
</ng-template>

<!-- 2. Show the same template in two places -->
<ng-container *ngTemplateOutlet="greeting" />
<ng-container *ngTemplateOutlet="greeting" />

<!-- 3. Use as @if else -->
@if (!isLoading) {
  <p>Data loaded</p>
} @else {
  <ng-container *ngTemplateOutlet="loading" />
}

<ng-template #loading>
  <p>Loading...</p>
</ng-template>

<!-- 4. Pass data into the template -->
<ng-template #userCard let-name="name" let-age="age">
  <p>{{ name }} is {{ age }} years old</p>
</ng-template>

<ng-container *ngTemplateOutlet="userCard; context: { name: 'John', age: 25 }" />
<ng-container *ngTemplateOutlet="userCard; context: { name: 'Sara', age: 30 }" />
```

- **1**: `<ng-template #greeting>` is hidden. Nothing shows from it alone.
- **2**: `*ngTemplateOutlet="greeting"` shows **Hello from template!** twice. Write once, use many times.
- **3**: `isLoading` is `true`, so the `#loading` template shows **Loading...**.
- **4**: `context` sends `name` and `age`. `let-name` and `let-age` receive them, so it shows **John is 25 years old** and **Sara is 30 years old**.

## ng-container

> **Definition:** `<ng-container>` groups elements **without adding an extra tag** to the page.

- **Group without extra tag**: a `<div>` adds a real tag to the page. `<ng-container>` does not.
- **Use with control flow**: wrap many elements in one `@if` or `@for` without an extra `<div>`.
- **Use with outlets**: a place to show a template or component (`*ngTemplateOutlet`, `*ngComponentOutlet`).

### Example

**template-learning.ts**

```typescript
export class TemplateLearning {
  isLoggedIn: boolean = true;
  users: { id: number; name: string; email: string }[] = [
    { id: 1, name: 'John', email: 'john@mail.com' },
    { id: 2, name: 'Sara', email: 'sara@mail.com' },
  ];
}
```

**template-learning.html**

```html
<!-- 1. With <div>: adds an extra tag -->
<div>
  <h3>Title</h3>
  <p>Text</p>
</div>

<!-- 2. With <ng-container>: no extra tag -->
<ng-container>
  <h3>Title</h3>
  <p>Text</p>
</ng-container>

<!-- 3. Inside a table, where a <div> is not allowed -->
<table>
  @for (user of users; track user.id) {
    <ng-container>
      <tr><td>{{ user.name }}</td></tr>
      <tr><td>{{ user.email }}</td></tr>
    </ng-container>
  }
</table>

<!-- 4. As a place to show a template -->
<ng-template #welcome>
  <p>Welcome!</p>
</ng-template>

<ng-container *ngTemplateOutlet="welcome" />
```

- **1**: the page gets an extra `<div>` around `<h3>` and `<p>`.
- **2**: the page gets only `<h3>` and `<p>`. `<ng-container>` disappears.
- **3**: each user gets two rows. A `<div>` inside `<table>` would break the table, so `<ng-container>` groups the rows instead.
- **4**: `<ng-container>` is the place where the `#welcome` template shows.

## Template Variables

> **Definition:** A template variable (`#name`) gives an element a name, so you can use it in other places in the HTML.

- **`#name` on an HTML tag**: gives you that HTML element (like an `<input>`), so you can read its value.
- **`#name` on a component**: gives you that component, so you can call its methods.

### Example

**template-learning.ts**

```typescript
export class TemplateLearning {
  message: string = '';

  showValue(value: string): void {
    this.message = 'You typed: ' + value;
  }
}
```

**template-learning.html**

```html
<!-- 1. #name on an HTML tag -->
<input #nameBox placeholder="Type your name" />
<button (click)="showValue(nameBox.value)">Show</button>
<p>{{ message }}</p>

<!-- 2. #name on a component -->
<app-child #child />
<button (click)="child.sayHello()">Call Child</button>
```

- **1**: `#nameBox` is the `<input>`. `nameBox.value` reads what the user typed and sends it to `showValue()`.
- **2**: `#child` is the child component. `child.sayHello()` calls its method directly from the HTML.

</td>
</tr>
</table>
