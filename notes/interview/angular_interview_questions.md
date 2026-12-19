## 1. What is Angular?

Angular is a TypeScript-based front-end framework developed by Google for building **single-page applications (SPAs)**. It uses components, modules, services, dependency injection, and RxJS.

**Key Features**

- Component-Based Architecture
- Two-Way Data Binding
- Dependency Injection (DI)
- Directives
- Routing
- Reactive Programming with RxJS
- Ahead-of-Time (AOT) Compilation

**Basic Building Blocks**

- Module
- Component
- Template
- Service
- Directive
- Pipe

## 2. What Is a Single Page Application (SPA)?

A Single Page Application (SPA) is a web application that loads the application only once. After that, when users navigate between pages, Angular updates only the required content instead of reloading the entire page. This makes the application faster, smoother, and provides a better user experience.

```text
🎯 Memory Trick
Traditional Website = Reload the whole house. 🏚
Angular SPA = Change only the room. 🏠✨
```

## 3. JIT and AOT compilation?

**JIT (Just-In-Time)** compiles Angular components and templates in the browser when the application starts. It is mainly used during development because builds are faster and debugging is easier.

**AOT (Ahead-Of-Time)** compiles the application during the build process before deployment. The browser receives already compiled JavaScript, resulting in faster startup, smaller bundles, better security, and improved performance. Therefore, AOT is recommended for production builds.

```text
🎯 Memory Trick
JIT = "Cook after the customer orders." 🍳
AOT = "Cook before the customer arrives." 🍕
```

## 4. What are the ways components communicate in Angular?

**Parent to Child** using `@Input()` to pass data from the parent component to the child.

**Child to Parent** using `@Output()` and `EventEmitter` to send events or data from the child back to the parent.

**Unrelated Components** using a shared service with `BehaviorSubject` (or Signals in modern Angular) to share data between components that don't have a direct parent-child relationship.

```text
🎯 Memory Trick
@Input()       = Parent gives information. 📦⬇️
@Output()      = Child returns information. ⬆️📦
Shared Service = A messenger carries information between unrelated components. 📬
```

## 5. What is the difference between Subject and BehaviorSubject?

**Subject** does not store any previous value. New subscribers receive only the values emitted after they subscribe.

**BehaviorSubject** stores the latest emitted value and immediately sends it to any new subscriber. It also requires an initial value when it is created.

```text
🎯 Memory Trick
Imagine a whiteboard in a classroom.
Subject         = Teacher speaks. If you weren't there, you missed it. 🎤
BehaviorSubject = Teacher writes the latest message on the whiteboard.
                  Anyone who enters can immediately read it. 📝
```

## 6. What are the different types of data binding in Angular?

**Interpolation (`{{ }}`)**: Displays component data in the HTML template.

**Property Binding (`[property]`)**: Binds a component value to an HTML element or directive property.

**Event Binding (`(event)`)**: Captures user events in the template and calls methods in the component.

**Two-Way Binding (`[(ngModel)]`)**: Combines property binding and event binding, allowing data to stay synchronized between the component and the view.

```text
🎯 Memory Trick
Interpolation → Show 📺
Property      → Set 🎨
Event         → Listen 🔔
Two-Way       → Talk Both Ways 🤝
```

## 7. What is TypeScript, and why is it used in Angular?

TypeScript is a superset of JavaScript developed by Microsoft. It adds features such as static typing, interfaces, enums, and decorators. Angular uses TypeScript because it helps catch errors during development, improves code readability, provides better IDE support like auto-completion and refactoring, and makes large applications easier to develop and maintain.

```text
🎯 Memory Trick
Imagine building a house:
JavaScript = Start building first, fix mistakes later. 🏠🔨
TypeScript = Check the blueprint before building. 📐✅
```

## 8. What is Lazy Loading in Angular?

Lazy Loading is an Angular feature that loads feature modules only when they are needed instead of loading the entire application during startup. This reduces the initial bundle size, improves application startup time, and enhances performance and user experience.

```text
🎯 Memory Trick
Without Lazy Loading = Carry all books every day. 🎒📚📚📚
With Lazy Loading    = Carry only today's book. 🎒📘
```

## 9. What is the difference between Template-Driven Forms and Reactive Forms in Angular?

Angular provides two approaches for handling forms:

- Template-Driven Forms
- Reactive Forms

**Template-Driven Forms** are simple, easy to use, and are mostly suitable for small forms because most of the logic is written in the HTML template.

**Reactive Forms are model-driven**, where the form structure and validation are defined in the TypeScript component. Reactive Forms are more scalable, testable, and suitable for complex applications.

```text
🎯 Memory Trick
Imagine building a house.

🟢 Template-Driven
The house already exists.
You just decorate it. 🏠🎨

🔵 Reactive
You first create the blueprint. 📐
Then build the house. 🏠
```

## 10. What is a Directive in Angular?

A Directive is a class in Angular that allows you to change the appearance or behavior of DOM elements.

- Structural Directives
- Attribute Directives

**Structural Directives** add or remove elements from the DOM.

Examples: `*ngIf`, `*ngFor`, `*ngSwitch`

**Attribute Directives** change the appearance or behavior of an existing element.

Examples: `ngClass`, `ngStyle`

```text
🎯 Memory Trick
Think of your WhatsApp group:
Structural Directive = Add or remove members from the group. 👥
Attribute Directive  = Change the group's name, icon, or description. 🖼✏️

People changing = Structural
Looks changing  = Attribute
```

## 11. What is a Pipe in Angular?

A Pipe is a feature in Angular that is used to transform or format data before displaying it in the UI. Pipes do not change the original data; they only change how it is displayed.

**Common Pipes**

- `date`
- `currency`
- `uppercase`
- `lowercase`
- `titlecase`
- `percent`
- `json`
- `slice`

```text
🎯 Memory Trick
Think of Instagram Filters 📸
You take a photo.

Original Photo 📷
↓
Apply Filter
↓
Beautiful Photo 🌅

Did Instagram change the original photo?
❌ No.
It only changed how the photo looks.

Pipe = Instagram Filter
It changes the display, not the original data.
```

## 12. What is the difference between Pure Pipe and Impure Pipe in Angular?

**A Pure Pipe** executes only when the input value or object reference changes.

**An Impure Pipe** executes during every change detection cycle, even if the input value has not changed.

```text
🎯 WhatsApp Memory Trick (Best)
Imagine your WhatsApp group.

🟢 Pure Pipe
You check the group only when you receive a notification. 🔔
No notification?
You don't open WhatsApp.

🔴 Impure Pipe
You open WhatsApp every 5 seconds.
Any new message?
Any new message?
Any new message?
Even if nobody sent anything.
😂 Waste of time.
```

## 13. What is Change Detection in Angular?

Change Detection is the process by which Angular checks whether the application data has changed and automatically updates the UI (DOM) to reflect those changes.

```text
🎯 Memory Trick
Think of a CCTV Camera 📷
A CCTV camera keeps watching.
If someone enters...
It records.
If nothing happens...
It keeps watching.

Angular also keeps checking:
"Did anything change?"
If yes,
Update the UI.
```

## 14. What are the types of Change Detection in Angular?

1. **Default (CheckAlways)**
2. **OnPush (CheckOnce)**

The Default strategy checks all components during every change detection cycle, whereas the OnPush strategy checks a component only when specific conditions are met, improving application performance.

```text
🎯 WhatsApp Memory Trick
🟢 Default
You keep checking WhatsApp every minute.
Even without notifications.

🔵 OnPush
You check WhatsApp only when you get a notification. 🔔
That is smarter.
```

## 15. What is a Singleton Service in Angular?

A Singleton Service is a service for which Angular creates only one instance and shares it across the entire application. All components that inject the service use the same shared instance. This is commonly achieved by providing the service with `providedIn: 'root'`.

```text
🎯 Memory Trick
Think of Your Wi-Fi Router 📶
Your house has:
Laptop 💻
Mobile 📱
TV 📺
Tablet 📱

Do you have four Wi-Fi routers?
❌ No.

You have:
          📶 Router
       /   |    |   \
     💻   📱   📺   📱

Everyone shares the same router.
👉 Singleton Service = One Router for Everyone
```

## 16. What is Dependency Injection (DI) in Angular?

Dependency Injection is a feature in Angular where Angular creates a service and gives it to the component automatically. The component simply uses the service instead of creating it itself.

```text
🎯 Super Memory Trick
Imagine you are in a hotel.
Do you bring your own:
Bed 🛏
TV 📺
Air Conditioner ❄️
❌ No.
The hotel provides everything.
You simply use it.

👉 Angular is the hotel.
👉 Services are the facilities.
👉 Components are the guests.

Hotel provides   → You use
Angular provides → Component uses
```

## 17. What are Angular Component Lifecycle Hooks?

Angular Lifecycle Hooks are special methods that Angular calls automatically at different stages of a component's life, such as when it is created, updated, and destroyed. They allow developers to execute custom logic at specific moments in the component lifecycle.

| Order | Hook | How often used | Purpose |
|-------|------|----------------|---------|
| 1 | `constructor` | ⭐⭐⭐⭐⭐ Very Common | Creates the component instance and performs Dependency Injection (DI). |
| 2 | `ngOnChanges` | ⭐⭐⭐⭐ Common | Runs whenever an `@Input()` property changes. |
| 3 | `ngOnInit` | ⭐⭐⭐⭐⭐ Most Common | Initializes the component (API calls, initial data loading, variable initialization). |
| 4 | `ngDoCheck` | ⭐ Rare | Performs custom change detection. |
| 5 | `ngAfterContentInit` | ⭐ Rare | Runs once after projected content (`<ng-content>`) is initialized. |
| 6 | `ngAfterContentChecked` | ⭐ Rare | Runs after Angular checks the projected content. |
| 7 | `ngAfterViewInit` | ⭐⭐⭐⭐ Common | Runs once after the component view and child views are initialized. Commonly used with `@ViewChild`, DOM manipulation, charts, and third-party libraries. |
| 8 | `ngAfterViewChecked` | ⭐ Rare | Runs after Angular checks the component view and child views. |
| 9 | `ngOnDestroy` | ⭐⭐⭐⭐⭐ Most Common | Runs before the component is destroyed. Used to unsubscribe Observables, clear timers, and remove event listeners. |

## 18. What is the difference between @ViewChild and @ContentChild in Angular?

`@ViewChild` is used to access elements, child components, or directives that belong to the component's own template.

`@ContentChild` is used to access content that is projected into the component using `<ng-content>`.

```text
🎯 Memory Trick
Imagine your WhatsApp.

ViewChild
Messages you typed. 📱
They are yours.

ContentChild
Someone forwards a message to you. 📩
It came from another person.
```

## 19. What is Content Projection in Angular?

Content Projection is an Angular feature that allows a parent component to pass HTML content into a child component using the `<ng-content>` element. It helps create flexible and reusable components.

```text
🚀 Memory Trick
Component  = Box 📦
ng-content = Empty Space
Parent     = Puts Items Inside
```

## 20. What is an HTTP Interceptor in Angular?

An HTTP Interceptor is a service in Angular that intercepts every HTTP request and response before they reach the server or the component. It is commonly used to add authentication tokens, log requests, handle errors, and modify requests or responses globally.

```text
🎯 Memory Trick
🛡 Security Guard
Imagine an office.
Everyone must pass through the security gate.

Employee
↓
Security Guard
↓
Office

The guard checks:
ID Card
Bag
Visitor Pass
If everything is okay,
You can enter.

👉 Interceptor = Security Guard
```

## 21. What is a Route Guard in Angular?

A Route Guard is an Angular feature that controls whether a user can navigate to a route. It is commonly used for authentication, authorization, preventing data loss, or controlling access to specific pages.

```text
🎯 Memory Trick
🛡 Security Guard at a Mall

Customer
↓
Security Guard
↓
Mall

The guard checks:
Ticket 🎫
Bag 🎒
If everything is okay,
You can enter.
Otherwise,
You stay outside.

👉 Route Guard decides who can enter a route.
```

## 22. What is the difference between Authentication and Authorization?

**Authentication** verifies who the user is.

**Authorization** determines what the authenticated user is allowed to access.

```text
🎯 Memory Trick
🏫 School

Authentication
Teacher asks:
"What is your name?"
You answer.
Teacher finds your name in the attendance register.
✅ You're a student.

Authorization
Now you say:
"I want to enter the Principal's office."
Teacher says:
❌ Only teachers and the principal can enter.
That's Authorization.
```

## 23. What is a Standalone Component in Angular?

A Standalone Component is a component that does not need to be declared inside an NgModule. It can directly import the dependencies it needs, making Angular applications simpler and more modular.

## 24. What is an NgModule in Angular?

An NgModule is a container that groups related components, directives, pipes, and services into a single unit. It helps Angular organize and manage an application.

## 25. What are Signals in Angular?

Signals are a reactive state management feature in Angular that stores a value and automatically notifies Angular when that value changes. This allows the UI to update automatically without manually triggering change detection.

```text
🎯 Memory Trick
📱 WhatsApp Notification
Your friend sends:
Hi 👋
Immediately,
Your phone shows:
🔔 New Message
You don't refresh WhatsApp.
The notification tells you something changed.

👉 Signal = Notification
```

## 26. What are CSR, SSR, SSG, and Hydration in Angular?

**Client-Side Rendering (CSR)**: the browser downloads the JavaScript and builds the page on the user's device.

**Server-Side Rendering (SSR)**: the server renders the HTML first and sends a fully rendered page to the browser.

**Static Site Generation (SSG)**: creates HTML pages at build time. These pre-generated pages are served directly to users without generating them for each request.

**Hydration**: the process where Angular takes the HTML already rendered by the server and attaches JavaScript to make the page fully interactive.

```text
🧠 Super Memory Trick (Restaurant Story)

CSR 🍅
Restaurant gives ingredients.
You cook.

SSR 🍛
Restaurant cooks.
You eat.

SSG 📦
Restaurant cooked yesterday.
Ready to serve.

Hydration 🍴
Food is already on the table.
Waiter brings spoon.
Now you can eat.
```

## 27. What is View Encapsulation in Angular?

View Encapsulation controls how component CSS is applied. It determines whether a component's styles are limited to that component or can affect other components.

Angular provides **three types** of View Encapsulation:

1. **Emulated** (Default)
2. **None**
3. **ShadowDom**

**Emulated**: Styles are applied only to the current component. Angular automatically adds unique attributes to prevent styles from affecting other components.

**None**: Component styles are global. They are not restricted to the component and can affect any element in the application.

**ShadowDom**: Uses the browser's native Shadow DOM to completely isolate a component's HTML and CSS from the rest of the application.

```text
🧠 Super Memory Trick
Imagine three houses.

🏠 Emulated
Fence Around House
Only my garden

🌍 None
No Fence
Everyone can enter

🏰 ShadowDom
Fortress
Nobody enters
Nobody leaves
```

## 28. What is trackBy in *ngFor?

`trackBy` is used with `*ngFor` to help Angular identify list items uniquely. Instead of recreating all DOM elements when the list changes, Angular updates only the changed items, improving performance.

```text
🎯 Memory Trick
🏫 School Roll Number

Students   Roll No
           101
           102
           103
           104

Teacher never says "Blue shirt".
Teacher says "Roll No 103".
Because Roll Number is unique.

👉 trackBy = Roll Number
```

## 29. What is Angular Performance Optimization?

Angular Performance Optimization is the process of improving an Angular application's speed, reducing load time, minimizing memory usage, and providing a smoother user experience.

- **Lazy Loading**: Faster initial load
- **OnPush Change Detection**: Less change detection
- **trackBy**: Fewer DOM updates
- **Lazy Load Image**: Faster page rendering
- **Standalone Components**: Simpler architecture
- **Signals**: Reactive updates
- **Pure Pipes**: Less computation
- **Avoid Calling Functions in HTML**
- **Unsubscribe Observables**: Prevent memory leaks
- **Enable Production Build**: Smaller bundle size

## 30. What is the difference between Observables and Promises in Angular?

A **Promise** handles a single asynchronous value and completes once.

An **Observable** can emit multiple values over time and provides powerful features like cancellation, operators, and lazy execution.

```text
🎯 Memory Trick
📦 Courier Service

Promise
Courier
↓
One Parcel
↓
Delivered
Done

Observable
Courier Subscription
↓
Parcel Today
↓
Parcel Tomorrow
↓
Parcel Next Week
↓
Continue...
```
