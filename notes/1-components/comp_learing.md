<table>
<tr>
<td valign="top" width="200">

**Topics**

- [Selector](#selector)
- [Styling Components](#styling-components)
- [Input and Output](#input-and-output)
- [Content Projection](#content-projection-with-ng-content)
- [Component Lifecycle](#component-lifecycle)
- [ViewChild and ContentChild](#viewchild-and-contentchild)
- [Inheritance](#inheritance)
- [Programmatic Rendering](#programmatically-rendering-components)

</td>
<td valign="top">

## Selector

```typescript
@Component({
  selector: 'profile-photo',
  ...
})
```

### Usage

```typescript
@Component({
  template: `
    <profile-photo />
    <button>Upload a new profile photo</button>`,
  ...,
})
```

## Styling Components

There are three ways to add styles to a component:

- **`styles`**: write the CSS inline inside the component.
- **`styleUrl`**: link one separate CSS file.
- **`styleUrls`**: link several CSS files (an array).

### ViewEncapsulation

Controls whether a component's styles stay inside the component or affect the whole page.

```typescript
@Component({
  selector: 'profile-photo',
  encapsulation: ViewEncapsulation.Emulated,
  styles: `img { border-radius: 50%; }`,
  styleUrl: 'profile-photo.css',
  // or
  styleUrls: ['profile-photo.css', 'theme.css'],
  ...
})
```

| Mode | This style affects outside? | Outside style affects this? |
|------|-----------------------------|-----------------------------|
| **Emulated** (default) | ❌ No | ✅ Yes |
| **ShadowDom** | ❌ No | ❌ No |
| **None** | ✅ Yes | ✅ Yes |

> "Outside style" = global styles like `styles.scss`.

**How it works:**

- **Emulated** (default): This component's styles do **not** affect outside components. But outside styles **do** affect this component.
- **ShadowDom**: This component's styles do **not** affect outside components. And outside styles do **not** affect this component.
- **None**: This component's styles **do** affect outside components. And outside global styles **do** affect this component too.

## Input and Output

- **`@Input()`**: used to pass a value or data from the parent **to the child**.
- **`@Output()`**: used to send data from the child **to the parent**, using `EventEmitter`.

### Example

Child:

```typescript
@Component({
  selector: 'app-child',
  template: `
    <p>{{ name }}</p>
    <button (click)="sendData()">Send</button>`,
})
export class Child {
  @Input() name: string = '';
  @Output() message: EventEmitter<string> = new EventEmitter<string>();

  sendData(): void {
    this.message.emit('Hello Parent');
  }
}
```

Parent:

```typescript
@Component({
  selector: 'app-parent',
  imports: [Child],
  template: `
    <app-child [name]="userName" (message)="onMessage($event)" />
    <p>From child: {{ childMessage }}</p>`,
})
export class Parent {
  userName: string = 'John';
  childMessage: string = '';

  onMessage(data: string): void {
    this.childMessage = data;
  }
}
```

## Content Projection with ng-content

- **`<ng-content>`**: a placeholder in the child. Whatever the parent writes **between** the child's tags is shown in that place.

### Simple Version

Child:

```typescript
@Component({
  selector: 'app-card',
  template: `
    <div class="card">
      <ng-content />
    </div>`,
})
export class Card {}
```

Parent:

```html
<app-card>
  <p>This text comes from the parent.</p>
</app-card>
```

### Advanced Version (with select)

- **`<ng-content select="...">`**: shows only the content that matches the selector (like `header` or `footer`).
- **`<ng-content>` without `select`**: shows all the remaining content.

Child:

```typescript
@Component({
  selector: 'app-card',
  template: `
    <div class="card">
      <ng-content select="header" />
      <ng-content />
      <ng-content select="footer" />
    </div>`,
})
export class Card {}
```

Parent:

```html
<app-card>
  <header>Card Title</header>
  <p>This is the card body.</p>
  <footer>Card Footer</footer>
</app-card>
```

## Component Lifecycle

| Method | When it runs |
|--------|--------------|
| `constructor` | When Angular creates the component. |
| `ngOnChanges` | Every time an `@Input()` value changes. |
| `ngOnInit` | Once, after the inputs are set. |
| `ngAfterContentInit` | Once, after the `<ng-content>` is loaded. |
| `ngAfterViewInit` | Once, after the component's view (template) **and its child components** are loaded. |
| `ngOnDestroy` | Once, just before the component is removed. |

### Example

Each hook just prints a message, so you can see **when** it runs.

Child:

```typescript
@Component({
  selector: 'app-child',
  template: `<p>Hello {{ name }}</p>`,
})
export class Child {
  @Input() name: string = '';

  constructor() {
    console.log('1. constructor: component created');
  }

  ngOnChanges(): void {
    console.log('2. ngOnChanges: name is', this.name);
  }

  ngOnInit(): void {
    console.log('3. ngOnInit: component started');
  }

  ngAfterContentInit(): void {
    console.log('4. ngAfterContentInit: ng-content ready');
  }

  ngAfterViewInit(): void {
    console.log('5. ngAfterViewInit: template ready');
  }

  ngOnDestroy(): void {
    console.log('6. ngOnDestroy: component removed');
  }
}
```

Parent:

```html
<input [(ngModel)]="userName" />
<button (click)="show = !show">Show / Hide</button>

@if (show) {
  <app-child [name]="userName" />
}
```

What you see in the console:

- Page loads: **1, 2, 3, 4, 5**
- Type in the input: **2** again (the name changed)
- Click Hide: **6**

## ViewChild and ContentChild

Used to get a reference to a child element or component, so you can use it in the class.

- **`@ViewChild`**: gets something written **inside this component's own template**. Ready in `ngAfterViewInit`.
- **`@ContentChild`**: gets something the **parent passes in** through `<ng-content>`. Ready in `ngAfterContentInit`.

### ViewChild Example

The parent puts the child in its HTML, marks it with a template reference variable (`#childRef`), and accesses it with `@ViewChild`.

**child.ts**

```typescript
@Component({
  selector: 'app-child',
  templateUrl: './child.html',
})
export class Child {
  sayHello(): void {
    console.log('Hello from child');
  }
}
```

**child.html**

```html
<p>I am the child</p>
```

**parent.ts**

```typescript
@Component({
  selector: 'app-parent',
  imports: [Child],
  templateUrl: './parent.html',
})
export class Parent {
  @ViewChild('childRef') child!: Child;

  ngAfterViewInit(): void {
    this.child.sayHello();
  }
}
```

**parent.html**

```html
<app-child #childRef />
```

- `#childRef` is the template reference variable on the child tag.
- `@ViewChild('childRef')` uses that name to get the child component.
- Now the parent can call the child's method: `this.child.sayHello()`.

### ContentChild Example

The parent puts a tag **between** the child's tags. The child gets it.

**child.ts**

```typescript
@Component({
  selector: 'app-child',
  templateUrl: './child.html',
})
export class Child {
  @ContentChild('msg') msg!: ElementRef;

  ngAfterContentInit(): void {
    console.log(this.msg.nativeElement.textContent);
  }
}
```

**child.html**

```html
<ng-content />
```

**parent.ts**

```typescript
@Component({
  selector: 'app-parent',
  imports: [Child],
  templateUrl: './parent.html',
})
export class Parent {}
```

**parent.html**

```html
<app-child>
  <p #msg>Hello from parent</p>
</app-child>
```

- `<p #msg>` is written in the parent's HTML but shown through the child's `<ng-content />`.
- So the child uses `@ContentChild('msg')` to get it and prints "Hello from parent".

## Inheritance

If two components have the **same methods**, put those methods in one reusable class and **extend** it. Then you write them only once.

### Before (repeated code)

ComponentA and ComponentB each have 4 methods. 2 are the **same** in both, and 2 are their **own**.

```typescript
export class ComponentA {
  save(): void { console.log('Saved'); }       // same
  delete(): void { console.log('Deleted'); }   // same
  openA(): void { console.log('Open A'); }     // own
  closeA(): void { console.log('Close A'); }   // own
}

export class ComponentB {
  save(): void { console.log('Saved'); }       // same
  delete(): void { console.log('Deleted'); }   // same
  openB(): void { console.log('Open B'); }     // own
  closeB(): void { console.log('Close B'); }   // own
}
```

### After (with inheritance)

**comp-reuse.ts**: holds the common methods.

```typescript
@Directive()
export class CompReuse {
  save(): void {
    console.log('Saved');
  }

  delete(): void {
    console.log('Deleted');
  }
}
```

**component-a.ts**: extends `CompReuse` and keeps only its own methods.

```typescript
@Component({
  selector: 'app-component-a',
  templateUrl: './component-a.html',
})
export class ComponentA extends CompReuse {
  openA(): void {
    console.log('Open A');
  }

  closeA(): void {
    console.log('Close A');
  }
}
```

**component-a.html**

```html
<button (click)="save()">Save</button>
<button (click)="delete()">Delete</button>
<button (click)="openA()">Open A</button>
<button (click)="closeA()">Close A</button>
```

**component-b.ts**

```typescript
@Component({
  selector: 'app-component-b',
  templateUrl: './component-b.html',
})
export class ComponentB extends CompReuse {
  openB(): void {
    console.log('Open B');
  }

  closeB(): void {
    console.log('Close B');
  }
}
```

**component-b.html**

```html
<button (click)="save()">Save</button>
<button (click)="delete()">Delete</button>
<button (click)="openB()">Open B</button>
<button (click)="closeB()">Close B</button>
```

- `save()` and `delete()` are written once, in `CompReuse`.
- `extends CompReuse` gives both components those methods, so their HTML can use them.
- `@Directive()` on the reusable class lets Angular features (like `@Input()`) work in it too.

## Programmatically Rendering Components

Show a component or HTML **from code** (for example, on a button click) instead of writing it directly in HTML. There are three ways. The example below uses **one parent** with all three.

- **NgComponentOutlet**: set which component to show, and the HTML shows it.
- **ViewContainerRef**: create the component yourself from the `.ts` file.
- **NgTemplateOutlet**: show a piece of HTML (`ng-template`), not a component.

**child.html**

```html
<p>I am the child</p>
```

**parent.html**

```html
<!-- Way 1: NgComponentOutlet -->
<button (click)="showWay1()">Show with NgComponentOutlet</button>
<ng-container *ngComponentOutlet="myComponent" />

<!-- Way 2: ViewContainerRef -->
<button (click)="showWay2()">Show with ViewContainerRef</button>
<ng-container #box />

<!-- Way 3: NgTemplateOutlet -->
<ng-template #hello>
  <p>Hello from template</p>
</ng-template>

<button (click)="showWay3()">Show with NgTemplateOutlet</button>
@if (showTemplate) {
  <ng-container *ngTemplateOutlet="hello" />
}
```

**parent.ts**

```typescript
export class Parent {
  // Way 1
  myComponent: Type<Child> | null = null;

  // Way 2
  @ViewChild('box', { read: ViewContainerRef }) box!: ViewContainerRef;

  // Way 3
  showTemplate: boolean = false;

  showWay1(): void {
    this.myComponent = Child;
  }

  showWay2(): void {
    this.box.createComponent(Child);
  }

  showWay3(): void {
    this.showTemplate = true;
  }
}
```

- **Way 1**: `myComponent` becomes `Child`. `*ngComponentOutlet` sees it and shows the child.
- **Way 2**: `createComponent(Child)` adds the child where `#box` is.
- **Way 3**: `showTemplate` becomes `true`. `*ngTemplateOutlet="hello"` shows the HTML inside `<ng-template #hello>`.

</td>
</tr>
</table>
