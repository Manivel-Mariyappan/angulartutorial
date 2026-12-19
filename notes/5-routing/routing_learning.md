<table>
<tr>
<td valign="top" width="200">

**Topics**

- [What is Routing](#what-is-routing)
- [Defining Routes](#defining-routes)
- [RouterOutlet](#routeroutlet)
- [RouterLink and RouterLinkActive](#routerlink-and-routerlinkactive)
- [Route Parameters](#route-parameters)
- [Query Parameters](#query-parameters)
- [Navigating from Code](#navigating-from-code)
- [Redirects and 404 Page](#redirects-and-404-page)
- [Child Routes](#child-routes)
- [Lazy Loading](#lazy-loading)
- [Route Guards](#route-guards)
- [Resolver](#resolver)
- [Router Lifecycle and Events](#router-lifecycle-and-events)

</td>
<td valign="top">

## What is Routing

> **Definition:** Routing lets the user move between pages (components) in your app **without reloading** the whole page.

## Defining Routes

> **Definition:** A route connects a **URL path** to a **component**, like `/home` → `Home`.

- **`path`**: the URL, without the first `/`. `''` means the home page.
- **`component`**: the component to show for that URL.
- **`provideRouter(routes)`**: turns on routing in the app with your routes.
- **`<router-outlet />`**: the place where the route's component is shown.

### Route Properties

| Property | What it does |
|----------|--------------|
| `path` | The URL for this route. |
| `title` | The text shown in the browser tab. |
| `component` | The component to show. |
| `loadComponent` | Loads the component **only when needed** (lazy loading). |
| `children` | Pages inside this page (child routes). |
| `loadChildren` | Loads a **group of routes** only when needed. |
| `redirectTo` | Sends the user to another URL. |
| `pathMatch` | `'full'` = the whole URL must match. `'prefix'` = only the start must match. Used with `redirectTo`. |
| `canActivate` | A guard: decides if the user is **allowed** to open the page. |
| `resolve` | Loads data **before** the page opens. |

**app.routes.ts**

```typescript
export const routes: Routes = [
  // path + title + component
  { path: 'home', title: 'Home', component: HomePage },

  // loadComponent
  { path: 'about', loadComponent: () => import('./about/about').then((m) => m.About) },

  // children
  {
    path: 'settings',
    component: SettingsPage,
    children: [
      { path: 'profile', component: ProfilePage },
      { path: 'password', component: PasswordPage },
    ],
  },

  // loadChildren
  { path: 'shop', loadChildren: () => import('./shop/shop.routes').then((m) => m.shopRoutes) },

  // redirectTo + pathMatch
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  // canActivate + resolve
  {
    path: 'admin',
    component: AdminPage,
    canActivate: [authGuard],
    resolve: { user: userResolver },
  },
];
```

- `/home` shows `HomePage` with the tab title **Home**.
- `/about` downloads `About` only when the user opens it.
- `/settings/profile` shows `ProfilePage` inside `SettingsPage`.
- `/shop/...` downloads all the shop routes (from `shop.routes.ts` below) only when needed.
- `/` goes to `/home`.
- `/admin` opens only if `authGuard` allows it, and `userResolver` loads the user first.

**shop/shop.routes.ts**: the routes that `loadChildren` loads.

```typescript
export const shopRoutes: Routes = [
  { path: '', component: ShopHome },
  { path: 'cart', component: ShopCart },
  { path: 'product/:id', component: ShopProduct },
];
```

- `/shop` shows `ShopHome`.
- `/shop/cart` shows `ShopCart`.
- `/shop/product/5` shows `ShopProduct`.
- These paths are added **after** `shop`, because `loadChildren` is on the `shop` route.

### Setup Steps

**Step 1: app.routes.ts**: list the routes.

```typescript
export const routes: Routes = [
  {
    path: '',
    component: HomePage,
  },
  {
    path: 'admin',
    component: AdminPage,
  },
];
```

**Step 2: app.config.ts**: give the routes to Angular.

```typescript
export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
  ],
};
```

**Step 3: app.ts**: import `RouterOutlet`.

```typescript
@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
})
export class App {}
```

**Step 4: app.html**: add `<router-outlet />` where the page should show.

```html
<router-outlet />
```

- Open `/` and `HomePage` is shown inside `<router-outlet />`.
- Open `/admin` and `AdminPage` is shown inside `<router-outlet />`.

## RouterOutlet

> **Definition:** `<router-outlet />` is the **place** on the page where the routed component is shown.

- Anything **outside** `<router-outlet />` (like a header or footer) stays on every page.
- Only the part **inside** `<router-outlet />` changes when the URL changes.

### Example

**app.html**

```html
<header>My App</header>

<router-outlet />

<footer>© 2026</footer>
```

- Open `/home`: the page shows **My App**, then `HomePage`, then **© 2026**.
- Open `/admin`: **My App** and **© 2026** stay the same. Only `HomePage` is replaced with `AdminPage`.

## RouterLink and RouterLinkActive

> **Definition:** `routerLink` makes a link that changes the page without reloading. `routerLinkActive` adds a CSS class when that link's page is open.

- **`routerLink="/home"`**: use this instead of `href`. `href` reloads the whole page, `routerLink` does not.
- **`routerLinkActive="active"`**: adds the `active` class when that page is open, so you can highlight the menu item.
- **`[routerLinkActiveOptions]="{ exact: true }"`**: highlight only when the URL matches **exactly** (useful for `/`).

### Example

**app.ts**

```typescript
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
```

**app.html**

```html
<nav>
  <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Home</a>
  <a routerLink="/about" routerLinkActive="active">About</a>
  <a routerLink="/admin" routerLinkActive="active">Admin</a>
</nav>

<router-outlet />
```

**app.scss**

```scss
.active {
  color: red;
  font-weight: bold;
}
```

- Click **About**: the URL becomes `/about` and `About` shows, **without reloading** the page.
- The **About** link gets the `active` class, so it turns red and bold.
- `exact: true` on **Home** stops it from staying red on every page (because every URL starts with `/`).

## Route Parameters

> **Definition:** A route parameter is a **value inside the URL**, like the `5` in `/user/5`.

- **`:id` in the path**: marks the part of the URL that can change.
- **`ActivatedRoute`**: gives you the current route, so you can read the parameter.
- **`snapshot.paramMap.get('id')`**: reads the value **once**, when the page opens.
- **`paramMap.subscribe()`**: reads the value **every time it changes**, even if you stay on the same page.

### Example

**app.routes.ts**

```typescript
export const routes: Routes = [
  { path: 'user/:id', component: UserPage },
];
```

**app.html**

```html
<a routerLink="/user/1">User 1</a>
<a routerLink="/user/2">User 2</a>

<router-outlet />
```

**user-page.ts**

```typescript
@Component({
  selector: 'app-user-page',
  templateUrl: './user-page.html',
})
export class UserPage {
  userId: string | null = '';

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    // Way 1: read once
    this.userId = this.route.snapshot.paramMap.get('id');

    // Way 2: read every time it changes
    this.route.paramMap.subscribe((params) => {
      this.userId = params.get('id');
    });
  }
}
```

**user-page.html**

```html
<p>User ID: {{ userId }}</p>
```

- Click **User 1**: the URL is `/user/1`, and the page shows **User ID: 1**.
- Click **User 2**: the URL is `/user/2`. Angular **reuses** the same `UserPage`, so only **Way 2** updates it to **User ID: 2**.
- Use **Way 1** when the page always opens fresh. Use **Way 2** when the ID can change while you are on the page.

## Query Parameters

> **Definition:** Query parameters are **extra values after `?`** in the URL, like `/products?page=2`.

- **No change in `app.routes.ts`**: query parameters are optional, so the route stays `products`.
- **`[queryParams]`**: adds them to a `routerLink`.
- **`queryParamMap`**: reads them in the component, from `ActivatedRoute`.
- **Route parameter vs query parameter**: `/user/5` = **which** item (required). `/products?page=2` = **extra options** like page, sort or search (optional).

### Example: Filter a Product List

A product page with category buttons. The chosen category is saved in the URL, like `/products?category=phone`. So if you **refresh** or **share** the link, the same filter is still applied.

**app.routes.ts**

```typescript
export const routes: Routes = [
  { path: 'products', component: ProductsPage },
];
```

**products-page.ts**

```typescript
@Component({
  selector: 'app-products-page',
  imports: [RouterLink],
  templateUrl: './products-page.html',
})
export class ProductsPage {
  allProducts: { id: number; name: string; category: string }[] = [
    { id: 1, name: 'iPhone 15', category: 'phone' },
    { id: 2, name: 'Galaxy S24', category: 'phone' },
    { id: 3, name: 'MacBook Air', category: 'laptop' },
    { id: 4, name: 'Dell XPS', category: 'laptop' },
  ];

  products: { id: number; name: string; category: string }[] = [];
  category: string | null = null;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.queryParamMap.subscribe((params) => {
      this.category = params.get('category');

      // No category in the URL: show all. Otherwise: show only that category.
      this.products = this.category
        ? this.allProducts.filter((p) => p.category === this.category)
        : this.allProducts;
    });
  }
}
```

**products-page.html**

```html
<a routerLink="/products">All</a>
<a routerLink="/products" [queryParams]="{ category: 'phone' }">Phones</a>
<a routerLink="/products" [queryParams]="{ category: 'laptop' }">Laptops</a>

<h3>Showing: {{ category ?? 'all' }}</h3>

<ul>
  @for (product of products; track product.id) {
    <li>{{ product.name }}</li>
  }
</ul>
```

| Click | URL | Shows |
|-------|-----|-------|
| **All** | `/products` | iPhone 15, Galaxy S24, MacBook Air, Dell XPS |
| **Phones** | `/products?category=phone` | iPhone 15, Galaxy S24 |
| **Laptops** | `/products?category=laptop` | MacBook Air, Dell XPS |

- Clicking a button only changes the `?category=...` part of the URL.
- `queryParamMap.subscribe()` sees the change, reads `category`, and filters the list.
- Refresh the page on `/products?category=laptop`: it still shows **only laptops**, because the filter is in the URL.

## Navigating from Code

> **Definition:** `Router.navigate()` changes the page **from the `.ts` file**, for example after saving a form.

- **`routerLink`**: the user clicks a link → page changes. (HTML)
- **`router.navigate()`**: your code decides **when** to change the page. (`.ts`)
- **`navigate(['/user', 5])`**: builds `/user/5`. Each part of the URL is one item in the array.
- **`navigate(['/products'], { queryParams: { page: 2 } })`**: builds `/products?page=2`.

### Example

One page with three buttons. Each one changes the page from code in a different way.

**app.routes.ts**

```typescript
export const routes: Routes = [
  { path: 'login', component: LoginPage },
  { path: 'dashboard', component: DashboardPage },
  { path: 'user/:id', component: UserPage },
  { path: 'products', component: ProductsPage },
];
```

**login-page.ts**

```typescript
@Component({
  selector: 'app-login-page',
  imports: [FormsModule],
  templateUrl: './login-page.html',
})
export class LoginPage {
  userName: string = '';
  searchText: string = '';
  error: string = '';

  constructor(private router: Router) {}

  // 1. Simple navigate
  login(): void {
    if (this.userName === 'admin') {
      this.router.navigate(['/dashboard']);
    } else {
      this.error = 'Wrong user name';
    }
  }

  // 2. Navigate with a route parameter
  openUser(id: number): void {
    this.router.navigate(['/user', id]);
  }

  // 3. Navigate with query parameters
  search(): void {
    this.router.navigate(['/products'], {
      queryParams: { search: this.searchText },
    });
  }
}
```

**login-page.html**

```html
<!-- 1. Simple navigate -->
<input [(ngModel)]="userName" placeholder="User name" />
<button (click)="login()">Login</button>
<p>{{ error }}</p>

<!-- 2. Route parameter -->
<button (click)="openUser(5)">Open User 5</button>

<!-- 3. Query parameters -->
<input [(ngModel)]="searchText" placeholder="Search products" />
<button (click)="search()">Search</button>
```

- **1**: type **admin** and click **Login** → opens `/dashboard`. Anything else → stays here and shows **Wrong user name**.
- **2**: click **Open User 5** → opens `/user/5`.
- **3**: type **phone** and click **Search** → opens `/products?search=phone`.
- A `routerLink` could not do **1**, because the page should change **only if** the login is correct.

## Redirects and 404 Page

> **Definition:** A redirect sends one URL to another. A wildcard route `**` shows a **"Page not found"** page for unknown URLs.

- **`redirectTo`**: sends the user to another URL.
- **`pathMatch: 'full'`**: redirect only when the **whole** URL matches. Always use it with `path: ''`.
- **`path: '**'`**: matches **any** URL that no other route matched.
- Always put the `**` route **last**. Angular checks routes from top to bottom, so anything after `**` is never reached.

### Example

**app.routes.ts**

```typescript
export const routes: Routes = [
  // 1. Redirect the home URL
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  { path: 'home', component: HomePage },
  { path: 'about', component: AboutPage },

  // 2. Redirect an old URL to a new one
  { path: 'about-us', redirectTo: 'about' },

  // 3. 404 page (always last)
  { path: '**', component: NotFoundPage },
];
```

**not-found-page.ts**

```typescript
@Component({
  selector: 'app-not-found-page',
  imports: [RouterLink],
  templateUrl: './not-found-page.html',
})
export class NotFoundPage {}
```

**not-found-page.html**

```html
<h2>404 - Page not found</h2>
<p>The page you are looking for does not exist.</p>
<a routerLink="/home">Go to Home</a>
```

| Open | What happens |
|------|--------------|
| `/` | **1**: redirects to `/home` |
| `/home` | shows `HomePage` |
| `/about-us` | **2**: redirects to `/about` |
| `/abc` | **3**: no route matches, so it shows **404 - Page not found** |

## Child Routes

> **Definition:** Child routes are **pages inside a page**, like `/settings/profile` and `/settings/password`.

- **`children: [...]`**: the list of child routes, inside the parent route.
- **Two `<router-outlet />`**:
  - The one in **app.html** shows the **parent** (`SettingsPage`).
  - The one in the **parent's HTML** shows the **child** (`ProfilePage` or `PasswordPage`).
- The child URL is **parent path + child path**: `settings` + `profile` = `/settings/profile`.

### Example

**Step 1: app.routes.ts**: the config.

```typescript
export const routes: Routes = [
  {
    path: 'settings',
    component: SettingsPage,
    children: [
      { path: '', redirectTo: 'profile', pathMatch: 'full' },
      { path: 'profile', component: ProfilePage },
      { path: 'password', component: PasswordPage },
    ],
  },
];
```

**Step 2: app.html**: the main outlet shows `SettingsPage`.

```html
<a routerLink="/settings">Settings</a>

<router-outlet />
```

**Step 3: settings-page.ts**: the parent needs `RouterOutlet` too.

```typescript
@Component({
  selector: 'app-settings-page',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './settings-page.html',
})
export class SettingsPage {}
```

**Step 4: settings-page.html**: the parent's own outlet shows the child.

```html
<h2>Settings</h2>

<nav>
  <a routerLink="profile" routerLinkActive="active">Profile</a>
  <a routerLink="password" routerLinkActive="active">Password</a>
</nav>

<!-- The child page shows here -->
<router-outlet />
```

**Step 5: profile-page.html** and **password-page.html**

```html
<p>Edit your profile here.</p>
```

```html
<p>Change your password here.</p>
```

**What you see:**

```text
app.html
└── <router-outlet />          → SettingsPage
      ├── Settings
      ├── [Profile] [Password]
      └── <router-outlet />    → ProfilePage or PasswordPage
```

| Open | Shows |
|------|-------|
| `/settings` | redirects to `/settings/profile` |
| `/settings/profile` | **Settings** + the menu + **Edit your profile here.** |
| `/settings/password` | **Settings** + the menu + **Change your password here.** |

- The **Settings** title and the menu stay. Only the part in the **parent's** `<router-outlet />` changes.
- `routerLink="profile"` has **no `/`**, so it adds to the current URL: `/settings` → `/settings/profile`.

## Lazy Loading

> **Definition:** Lazy loading downloads a page's code **only when the user opens it**, so the app starts faster.

- **`component`**: the page's code is downloaded **when the app starts**, even if the user never opens it.
- **`loadComponent`**: lazy loads **one component**.
- **`loadChildren`**: lazy loads **a group of routes** (a whole section, like a shop).
- With lazy loading, **do not import** the component at the top of `app.routes.ts`. `import()` inside the route loads it.

### Example 1: loadComponent

**app.routes.ts**

```typescript
export const routes: Routes = [
  // Normal: downloaded when the app starts
  { path: 'home', component: HomePage },

  // Lazy: downloaded only when /about is opened
  {
    path: 'about',
    loadComponent: () => import('./about/about-page').then((m) => m.AboutPage),
  },
];
```

**about/about-page.ts**

```typescript
@Component({
  selector: 'app-about-page',
  templateUrl: './about-page.html',
})
export class AboutPage {}
```

- The app starts **without** `AboutPage`'s code.
- Open `/about`: Angular downloads `about-page` now, then shows it.
- `.then((m) => m.AboutPage)` picks the class name from that file.

### Example 2: loadChildren

**app.routes.ts**

```typescript
export const routes: Routes = [
  { path: 'home', component: HomePage },

  // Lazy: all shop pages are downloaded only when /shop/... is opened
  {
    path: 'shop',
    loadChildren: () => import('./shop/shop.routes').then((m) => m.shopRoutes),
  },
];
```

**shop/shop.routes.ts**: a separate routes file for the shop section.

```typescript
export const shopRoutes: Routes = [
  { path: '', component: ShopHome },
  { path: 'cart', component: ShopCart },
  { path: 'product/:id', component: ShopProduct },
];
```

- The app starts **without** any shop code.
- Open `/shop`, `/shop/cart` or `/shop/product/5`: Angular downloads **all** the shop pages together, then shows the right one.
- After that, moving between shop pages is instant, because they are already downloaded.

### Which one to use?

| Use | When |
|-----|------|
| `loadComponent` | One page, like **About** or **Contact**. |
| `loadChildren` | A whole section with many pages, like **Shop** or **Admin**. |

> **Tip:** Run `ng build` and look for **Lazy chunk files** in the output. Each lazy page or section gets its own file.

## Route Guards

> **Definition:** A guard decides **whether the user is allowed** to open a page, like blocking a page until the user logs in.

- A guard is a **function** that returns `true` (allow) or `false` (block).
- **`canActivate: [authGuard]`**: runs the guard **before** opening the page.
- Instead of `false`, return a URL (`router.createUrlTree(['/login'])`) to **send the user somewhere else**.
- Create one with: `ng generate guard auth`

### Example

**auth.service.ts**: remembers if the user is logged in.

```typescript
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  isLoggedIn: boolean = false;
}
```

**auth.guard.ts**

```typescript
export const authGuard: CanActivateFn = () => {
  const auth: AuthService = inject(AuthService);
  const router: Router = inject(Router);

  if (auth.isLoggedIn) {
    return true; // allow
  }
  return router.createUrlTree(['/login']); // block and go to /login
};
```

**app.routes.ts**

```typescript
export const routes: Routes = [
  { path: 'login', component: LoginPage },
  { path: 'dashboard', component: DashboardPage, canActivate: [authGuard] },
];
```

**login-page.ts**

```typescript
export class LoginPage {
  constructor(private auth: AuthService, private router: Router) {}

  login(): void {
    this.auth.isLoggedIn = true;
    this.router.navigate(['/dashboard']);
  }
}
```

**login-page.html**

```html
<button (click)="login()">Login</button>
```

- Open `/dashboard` **before** login: `isLoggedIn` is `false`, so the guard sends you to `/login`.
- Click **Login**: `isLoggedIn` becomes `true`, and you go to `/dashboard`.
- This time the guard returns `true`, so the dashboard opens.

## Resolver

> **Definition:** A resolver **loads data before** the page opens, so the page has its data ready from the start.

- A resolver is a **function** that returns the data.
- **`resolve: { user: userResolver }`**: runs the resolver before opening the page, and saves the result as `user`.
- **`route.snapshot.data['user']`**: reads that data in the component.
- **Guard vs resolver**: a guard decides **if** the page can open. A resolver gets **data** for the page.

> **Note: ngOnInit vs Resolver**
>
> - **ngOnInit()**: Dashboard loads first, then charts and notifications load.
> - **Resolver**: Edit Patient page needs patient details before displaying the page.

### Example

**user.service.ts**

```typescript
@Injectable({
  providedIn: 'root',
})
export class UserService {
  getUser(id: string): { id: string; name: string } {
    return { id: id, name: 'John' };
  }
}
```

**user.resolver.ts**

```typescript
export const userResolver: ResolveFn<{ id: string; name: string }> = (route) => {
  const userService: UserService = inject(UserService);
  const id: string = route.paramMap.get('id') ?? '';
  return userService.getUser(id);
};
```

**app.routes.ts**

```typescript
export const routes: Routes = [
  {
    path: 'user/:id',
    component: UserPage,
    resolve: { user: userResolver },
  },
];
```

**user-page.ts**

```typescript
@Component({
  selector: 'app-user-page',
  templateUrl: './user-page.html',
})
export class UserPage {
  user: { id: string; name: string } = { id: '', name: '' };

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.user = this.route.snapshot.data['user'];
  }
}
```

**user-page.html**

```html
<p>ID: {{ user.id }}</p>
<p>Name: {{ user.name }}</p>
```

- Open `/user/5`: before the page opens, `userResolver` reads the `5` and gets the user.
- Then `UserPage` opens, and the data is **already there** in `snapshot.data['user']`.
- The page shows **ID: 5** and **Name: John** right away, with no empty screen.

## Router Lifecycle and Events

> **Definition:** When the user moves to a new page, the router goes through **steps** (find route → check guards → load data → show page). At each step it sends an **event** that you can listen to.

### Events in order

| # | Event | When it happens |
|---|-------|-----------------|
| 1 | `NavigationStart` | Navigation **starts**. Has the new URL. |
| 2 | `RoutesRecognized` | The router **found** which route matches the URL. |
| 3 | `GuardsCheckStart` | Guards (like `canActivate`) **start** running. |
| 4 | `GuardsCheckEnd` | Guards **finished**. Has the result: allowed or blocked. |
| 5 | `ResolveStart` | Resolvers **start** loading data. |
| 6 | `ResolveEnd` | Resolvers **finished**. The data is ready. |
| 7 | `NavigationEnd` | Navigation is **done**. The new page is shown. |
| – | `NavigationSkipped` | Navigation was **skipped**, for example the same URL again. |

### Error events

| Event | When it happens |
|-------|-----------------|
| `NavigationCancel` | Navigation was **stopped**, usually because a guard returned `false`. |
| `NavigationError` | Navigation **failed**, for example a resolver threw an error. |

### Example: Show "Loading..." While the Page Changes

- **`router.events.subscribe()`**: listens to all router events.
- **`instanceof`**: checks which event it is.

**app.ts**

```typescript
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
})
export class App {
  loading: boolean = false;

  constructor(private router: Router) {
    this.router.events.subscribe((event) => {
      // 1. Navigation starts: show Loading
      if (event instanceof NavigationStart) {
        this.loading = true;
        console.log('Start:', event.url);
      }

      // 2. Navigation ends in any way: hide Loading
      if (
        event instanceof NavigationEnd ||
        event instanceof NavigationCancel ||
        event instanceof NavigationError
      ) {
        this.loading = false;
        console.log('End:', event.url);
      }
    });
  }
}
```

**app.html**

```html
<a routerLink="/home">Home</a>
<a routerLink="/user/5">User 5</a>

@if (loading) {
  <p>Loading...</p>
}

<router-outlet />
```

- Click **User 5**: `NavigationStart` fires, so **Loading...** shows.
- The resolver loads the user. Then `NavigationEnd` fires, so **Loading...** hides and the page shows.
- If a guard blocks the page, `NavigationCancel` fires, so **Loading...** also hides.
- The console shows **Start: /user/5**, then **End: /user/5**.

</td>
</tr>
</table>
