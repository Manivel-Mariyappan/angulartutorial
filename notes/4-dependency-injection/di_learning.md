<table>
<tr>
<td valign="top" width="200">

**Topics**

- [What is Dependency Injection](#what-is-dependency-injection)
- [Creating a Service](#creating-a-service)
- [Injecting a Service](#injecting-a-service)
- [Providers](#providers)

</td>
<td valign="top">

## What is Dependency Injection

> **Definition:** Dependency Injection (DI) means Angular **creates and gives** a class (like a service) to your component, so you don't create it yourself with `new`.

### Example

**Without DI** (you create it yourself):

```typescript
export class DiLearning {
  logger: LoggerService = new LoggerService();
}
```

**With DI** (Angular gives it to you):

```typescript
export class DiLearning {
  constructor(private logger: LoggerService) {}
}
```

- Without DI, every component makes its **own copy** with `new`.
- With DI, Angular makes **one copy** and shares it with every component that asks.

## Creating a Service

> **Definition:** A service is a class with `@Injectable` that holds **shared code or data**, used by many components.

- **`@Injectable`**: tells Angular this class can be injected.
- **`providedIn: 'root'`**: one copy for the **whole app**.
- **Singleton service**: a service that has **only one copy** in the whole app. `providedIn: 'root'` makes a service a singleton, so every component gets the **same** copy and sees the **same** data.
- Create one with: `ng generate service services/user`

### Example

**user.service.ts**

```typescript
@Injectable({
  providedIn: 'root',
})
export class UserService {
  users: string[] = ['John', 'Sara'];

  getUsers(): string[] {
    return this.users;
  }

  addUser(name: string): void {
    this.users.push(name);
  }
}
```

- `users` is the shared data.
- `getUsers()` and `addUser()` are shared methods any component can use.

## Injecting a Service

> **Definition:** Injecting means asking Angular for a service, using the `constructor` or `inject()`.

- **`constructor(private x: Service)`**: the classic way.
- **`inject(Service)`**: the newer way. Works the same.

### Example

**di-learning.ts**

```typescript
@Component({
  selector: 'app-di-learning',
  templateUrl: './di-learning.html',
})
export class DiLearning {
  // Way 1: constructor
  constructor(private userService: UserService) {}

  // Way 2: inject() (use one way, not both)
  // userService = inject(UserService);

  users: string[] = [];

  ngOnInit(): void {
    this.users = this.userService.getUsers();
  }

  add(): void {
    this.userService.addUser('Ravi');
  }
}
```

**di-learning.html**

```html
<ul>
  @for (user of users; track user) {
    <li>{{ user }}</li>
  }
</ul>
<button (click)="add()">Add Ravi</button>
```

- Angular gives `UserService` to the component.
- The page shows **John, Sara**. Click the button and **Ravi** is added.

## Providers

> **Definition:** A provider tells Angular **where** a service is available and **how** to create it (`providedIn: 'root'` or `providers: []`).

| Where | How | Copies |
|-------|-----|--------|
| Whole app | `@Injectable({ providedIn: 'root' })` | **One** shared copy |
| One component | `providers: [Service]` in `@Component` | **New** copy for that component |

### Example

**counter.service.ts**

```typescript
@Injectable()
export class CounterService {
  count: number = 0;

  increase(): void {
    this.count++;
  }
}
```

**counter-box.ts**

```typescript
@Component({
  selector: 'app-counter-box',
  templateUrl: './counter-box.html',
  providers: [CounterService],
})
export class CounterBox {
  constructor(public counter: CounterService) {}
}
```

**counter-box.html**

```html
<p>Count: {{ counter.count }}</p>
<button (click)="counter.increase()">+1</button>
```

**di-learning.html**

```html
<app-counter-box />
<app-counter-box />
```

- `providers: [CounterService]` gives **each** `app-counter-box` its **own** copy.
- Click **+1** in the first box: only the first count goes up.
- If it was `providedIn: 'root'` instead, both boxes would share **one** count.

</td>
</tr>
</table>
