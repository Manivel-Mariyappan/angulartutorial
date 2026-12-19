<table>
<tr>
<td valign="top" width="200">

**Topics**

- [What is Rendering](#what-is-rendering)
- [CSR (Client-Side Rendering)](#csr-client-side-rendering)
- [SSR (Server-Side Rendering)](#ssr-server-side-rendering)
- [SSG (Static Site Generation)](#ssg-static-site-generation)
- [Hydration](#hydration)
- [Hybrid Rendering](#hybrid-rendering)
- [Quick Comparison](#quick-comparison)

</td>
<td valign="top">

## What is Rendering

> **Definition:** Rendering means **building the HTML** of the page. The only question is **where** and **when** it is built.

| Type | Where the HTML is built | When |
|------|-------------------------|------|
| **CSR** | In the **browser** | After the JavaScript loads |
| **SSR** | On the **server** | On **every** request |
| **SSG** | On the **build machine** | **Once**, at build time (`ng build`) |

```text
🍽️ Memory Trick – Food

CSR       → You cook at home.             (browser builds it)
SSR       → Restaurant cooks every order. (server, every time)
SSG       → Ready meals, made early.      (built once)
Hydration → Heating the ready meal.       (makes it clickable)
```

## CSR (Client-Side Rendering)

> **Definition:** The server sends an **almost empty** HTML page. The **browser** downloads the JavaScript, and Angular builds the page there.

This is the **default** when you create a project with `ng new` (this project uses CSR).

**What the server sends (index.html)**

```html
<body>
  <app-root></app-root>   <!-- empty! -->
  <script src="main.js"></script>
</body>
```

**What the user sees, step by step**

```text
1. Browser gets the empty HTML     → white screen ⬜
2. Browser downloads main.js       → still white ⬜
3. Angular runs and builds the page → page appears ✅
```

- ✅ Simple. No server needed (any static hosting works).
- ✅ Fast moving between pages after the first load.
- ❌ Slower **first** screen (white screen until the JS runs).
- ❌ Bad for **SEO**: search engines may see an empty page.
- 👉 Good for: dashboards, admin panels, pages behind a login.

## SSR (Server-Side Rendering)

> **Definition:** The **server** runs Angular and sends **full, ready HTML** for **every request**. The user sees the page immediately.

**Step 1: Add SSR to the project**

```bash
ng add @angular/ssr
```

This adds:

- **server.ts**: a small Node.js (Express) server that renders the pages.
- **app.config.server.ts**: the app config used on the server.
- **app.routes.server.ts**: which routes use SSR, SSG or CSR.

**Step 2: Choose SSR for a route**

**app.routes.server.ts**

```typescript
import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  { path: 'products/:id', renderMode: RenderMode.Server }, // 👈 SSR
  { path: '**', renderMode: RenderMode.Server },
];
```

**What the server sends now (for /products/5)**

```html
<body>
  <app-root>
    <h2>iPhone 15</h2>          <!-- already filled in! -->
    <p>Price: ₹79,999</p>
  </app-root>
  <script src="main.js"></script>
</body>
```

### Where does the API call happen?

You write the component **the same way as normal**. The API call stays in `ngOnInit()`.

**product-page.ts**

```typescript
import { Component, OnInit, WritableSignal, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';

interface Product {
  name: string;
  price: number;
}

@Component({
  selector: 'app-product-page',
  templateUrl: './product-page.html',
})
export class ProductPage implements OnInit {
  private http: HttpClient = inject(HttpClient);
  private route: ActivatedRoute = inject(ActivatedRoute);
  product: WritableSignal<Product | null> = signal<Product | null>(null);

  ngOnInit(): void {
    const id: string = this.route.snapshot.paramMap.get('id') ?? '';

    // 👇 The API call
    this.http.get<Product>(`https://api.example.com/products/${id}`).subscribe((data: Product) => {
      this.product.set(data);
    });
  }
}
```

**product-page.html**

```html
@if (product(); as p) {
  <h2>{{ p.name }}</h2>
  <p>Price: ₹{{ p.price }}</p>
}
```

**What happens when the user opens /products/5**

```text
1. Browser asks the Node server for /products/5
2. SERVER runs ProductPage → ngOnInit() → API call   👈 the API call happens HERE, on the server
3. Server WAITS until the API answers
4. Server fills the HTML with the data and sends it to the browser
   (it also saves the API answer inside the page)
5. Browser shows the full page immediately ✅
6. Hydration: ngOnInit() runs again in the browser → same GET
   → Angular uses the SAVED answer → NO second API call ✅
```

- The API is called **on the server**, not in the browser.
- Angular **waits** for the HTTP call to finish before it sends the HTML. That's why the page arrives already filled in.
- The saved answer is called the **HTTP transfer cache**. `provideClientHydration()` turns it on automatically, so the API is called only **once**.
- It works for **GET** requests. A **POST** is not saved, so it would run again in the browser.
- For SSR, use `provideHttpClient(withFetch())` in **app.config.ts**. `ng add @angular/ssr` suggests it, because `fetch` works better on the server.

- ✅ The user sees the content **immediately**.
- ✅ Good for **SEO**: search engines see the real content.
- ✅ Always **fresh** data, because it's built on every request.
- ❌ Needs a running **Node.js server**, and the server does work for every visit.
- 👉 Good for: product pages, news, anything public whose data changes often.

> **Note:** On the server there is **no `window`, `document` or `localStorage`**. Put browser-only code inside `afterNextRender()`, which runs **only in the browser**.

**theme-toggle.ts**

```typescript
import { Component, afterNextRender, signal, WritableSignal } from '@angular/core';

@Component({
  selector: 'app-theme-toggle',
  templateUrl: './theme-toggle.html',
})
export class ThemeToggle {
  theme: WritableSignal<string> = signal<string>('light');

  constructor() {
    afterNextRender(() => {
      // ✅ runs only in the browser, so localStorage is safe here
      this.theme.set(localStorage.getItem('theme') ?? 'light');
    });
  }
}
```

## SSG (Static Site Generation)

> **Definition:** The HTML is built **once, at build time** (`ng build`), and saved as files. Every user gets the **same ready-made file**. Also called **prerendering**.

**app.routes.server.ts**

```typescript
import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },      // 👈 SSG
  { path: 'about', renderMode: RenderMode.Prerender }, // 👈 SSG
];
```

**After `ng build`, the files are already made**

```text
dist/my-app/browser/
├── index.html          ← Home page, full HTML
└── about/
    └── index.html      ← About page, full HTML
```

**SSG for a route with a parameter**: tell Angular **which** ids to build.

```typescript
{
  path: 'products/:id',
  renderMode: RenderMode.Prerender,
  async getPrerenderParams() {
    return [{ id: '1' }, { id: '2' }, { id: '3' }]; // 👈 builds 3 pages
  },
},
```

- This builds `/products/1`, `/products/2` and `/products/3` at build time.
- ✅ **Fastest**: the file is ready, the server just sends it.
- ✅ Great for **SEO**. Can be hosted anywhere (no Node.js server needed).
- ❌ Data is only as fresh as the **last build**. To change the page, build again.
- 👉 Good for: home page, about, blog posts, docs (pages that rarely change).

## Hydration

> **Definition:** After SSR or SSG, the page is only **HTML** (you can see it, but buttons don't work yet). **Hydration** is when Angular, in the browser, **reuses that HTML** and attaches the events, so the page becomes **interactive**.

**app.config.ts**

```typescript
import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideClientHydration(withEventReplay()), // 👈 turns on hydration
  ],
};
```

(`ng add @angular/ssr` adds this line for you.)

```text
Without hydration:
Server HTML shown → Angular DELETES it → builds it again → flicker 😵

With hydration:
Server HTML shown → Angular REUSES it → adds click events → no flicker ✅
```

- **`provideClientHydration()`**: reuse the server HTML instead of rebuilding it.
- **`withEventReplay()`**: if the user clicks a button **before** hydration finishes, Angular remembers the click and runs it after. No click is lost.
- Hydration is only needed with **SSR or SSG**. A CSR page has no server HTML to reuse.

## Hybrid Rendering

> **Definition:** Hybrid rendering means using **different rendering for different routes** in the same app: SSG for some pages, SSR for some, CSR for others.

**app.routes.server.ts**

```typescript
import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },            // SSG – home rarely changes
  { path: 'about', renderMode: RenderMode.Prerender },       // SSG – static page
  { path: 'products/:id', renderMode: RenderMode.Server },   // SSR – price changes often
  { path: 'dashboard', renderMode: RenderMode.Client },      // CSR – behind login, no SEO
  { path: '**', renderMode: RenderMode.Server },             // everything else: SSR
];
```

| `renderMode` | Means |
|--------------|-------|
| `RenderMode.Prerender` | **SSG** – built once at build time |
| `RenderMode.Server` | **SSR** – built on the server for every request |
| `RenderMode.Client` | **CSR** – built in the browser |

- Your normal **app.routes.ts** stays the same. **app.routes.server.ts** only says **how** each route is rendered.

## Quick Comparison

| | CSR | SSR | SSG |
|---|---|---|---|
| HTML built | In the browser | On the server, every request | At build time, once |
| First screen | ❌ Slow (white screen) | ✅ Fast | ✅ Fastest |
| SEO | ❌ Poor | ✅ Good | ✅ Good |
| Data freshness | ✅ Always fresh | ✅ Always fresh | ❌ Fresh only at build time |
| Needs Node.js server | ❌ No | ✅ Yes | ❌ No |
| Needs hydration | ❌ No | ✅ Yes | ✅ Yes |
| Best for | Dashboards, admin | Product pages, news | Home, about, blog |

```text
🧠 How to choose
Page is the same for everyone and rarely changes → SSG
Page is public and its data changes often       → SSR
Page is private (after login) or very interactive → CSR
```

</td>
</tr>
</table>
