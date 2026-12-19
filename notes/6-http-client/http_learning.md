<table>
<tr>
<td valign="top" width="200">

**Topics**

- [What is HttpClient](#what-is-httpclient)
- [Setting Up HttpClient](#setting-up-httpclient)
- [Creating an API Service](#creating-an-api-service)
- [GET Request](#get-request)
- [POST Request](#post-request)
- [Query Parameters and Headers](#query-parameters-and-headers)
- [Handling Errors](#handling-errors)
- [Showing a Loader](#showing-a-loader)
- [Interceptors](#interceptors)

</td>
<td valign="top">

## What is HttpClient

> **Definition:** `HttpClient` is Angular's service to **talk to a server**: load data, send data, update it and delete it, using HTTP requests.

- It returns an **Observable**. The request is sent **only when you call `subscribe()`**.
- It turns the JSON from the server into a JavaScript object for you.
- You can give it a **type**, like `get<User[]>()`, so you know what comes back.

| Method | What it does | Example |
|--------|--------------|---------|
| `get()` | **Read** data | Load the user list |
| `post()` | **Add** new data | Add a new user |

All examples below use a free fake API: `https://jsonplaceholder.typicode.com/users`. It answers like a real server, but it **does not really save** your changes.

## Setting Up HttpClient

> **Definition:** Before you can use `HttpClient`, you turn it on **once** for the whole app with `provideHttpClient()`.

**app.config.ts**

```typescript
import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(), // 👈 turns on HttpClient
  ],
};
```

- Without this, you get the error **"No provider for HttpClient"**.

## Creating an API Service

> **Definition:** Put all HTTP calls in **one service**, not in components. Components ask the service for data.

**user.ts**: the shape of one user.

```typescript
export interface User {
  id: number;
  name: string;
  email: string;
}
```

**user-service.ts**

```typescript
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from './user';

@Injectable({ providedIn: 'root' })
export class UserService {
  private http: HttpClient = inject(HttpClient);
  private apiUrl: string = 'https://jsonplaceholder.typicode.com/users';

  // GET all users
  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl);
  }

  // POST: add a user
  addUser(user: Partial<User>): Observable<User> {
    return this.http.post<User>(this.apiUrl, user);
  }
}
```

- The service only **returns** the Observable. The component calls `subscribe()`.
- `Partial<User>` means "a User, but every field is optional", because a new user has no `id` yet.

## GET Request

> **Definition:** `get()` **reads** data from the server.

**user-list.ts**

```typescript
import { Component, OnInit, WritableSignal, inject, signal } from '@angular/core';
import { UserService } from './user-service';
import { User } from './user';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.html',
})
export class UserList implements OnInit {
  private userService: UserService = inject(UserService);
  users: WritableSignal<User[]> = signal<User[]>([]);

  ngOnInit(): void {
    this.userService.getUsers().subscribe((data: User[]) => {
      this.users.set(data); // 👈 save the result
    });
  }
}
```

**user-list.html**

```html
<h3>Users</h3>
<ul>
  @for (user of users(); track user.id) {
    <li>{{ user.name }} - {{ user.email }}</li>
  }
</ul>
```

- `ngOnInit()` loads the users when the page opens.
- The result is saved in a **signal**, so the screen updates when the data arrives.

> **Note:** This app is **zoneless** (the Angular 21 default). If you save the result in a normal property (`users: User[] = []`), the screen **will not update**. Use a **signal**.

## POST Request

> **Definition:** `post()` **sends new data** to the server to add it.

**user-list.ts** (add this method)

```typescript
addUser(name: string): void {
  const newUser: Partial<User> = { name: name, email: `${name.toLowerCase()}@mail.com` };

  this.userService.addUser(newUser).subscribe((created: User) => {
    this.users.update((list: User[]) => [...list, created]); // 👈 add to the list
  });
}
```

**user-list.html** (add this above the list)

```html
<input #nameBox placeholder="New user name" />
<button (click)="addUser(nameBox.value)">Add User</button>
```

- Type **John** and click **Add User**.
- The server answers with the new user, including its new `id` (`11`).
- `users.update()` adds it to the end of the list.

## Query Parameters and Headers

> **Definition:** **Query parameters** add `?key=value` to the URL. **Headers** send extra information, like a login token.

**user-service.ts** (add this method)

```typescript
import { HttpHeaders, HttpParams } from '@angular/common/http';

searchUsers(name: string): Observable<User[]> {
  const params: HttpParams = new HttpParams().set('name', name);
  const headers: HttpHeaders = new HttpHeaders().set('Authorization', 'Bearer my-token');

  return this.http.get<User[]>(this.apiUrl, { params: params, headers: headers });
}
```

- `searchUsers('Leanne Graham')` sends: `GET /users?name=Leanne%20Graham`
- With the header: `Authorization: Bearer my-token`
- Short way, without the classes: `{ params: { name: name } }`

## Handling Errors

> **Definition:** If the request fails (wrong URL, no internet, server down), the **`error`** callback runs instead of `next`.

**user-list.ts**

```typescript
import { HttpErrorResponse } from '@angular/common/http';

errorMessage: WritableSignal<string> = signal<string>('');

ngOnInit(): void {
  this.userService.getUsers().subscribe({
    next: (data: User[]) => this.users.set(data),
    error: (err: HttpErrorResponse) => {
      this.errorMessage.set(`Could not load users (status ${err.status})`);
    },
  });
}
```

**user-list.html**

```html
@if (errorMessage()) {
  <p class="error">{{ errorMessage() }}</p>
}
```

- Change `apiUrl` to a wrong URL like `.../userss` → the page shows **Could not load users (status 404)**.
- `err.status` is the HTTP status code: `404` = not found, `500` = server error, `0` = no internet.
- Add `retry(2)` (from RxJS) in `pipe()` to try again 2 more times before showing the error.

## Showing a Loader

> **Definition:** Show **"Loading..."** while the request runs, and hide it when it finishes, whether it worked or failed.

**user-list.ts**

```typescript
import { finalize } from 'rxjs';

loading: WritableSignal<boolean> = signal<boolean>(false);

loadUsers(): void {
  this.loading.set(true); // 👈 show the loader

  this.userService
    .getUsers()
    .pipe(finalize(() => this.loading.set(false))) // 👈 hide it at the end
    .subscribe((data: User[]) => this.users.set(data));
}
```

**user-list.html**

```html
<button (click)="loadUsers()">Load Users</button>

@if (loading()) {
  <p>Loading...</p>
}
```

- `finalize()` runs on **success and on error**, so the loader never gets stuck.

## Interceptors

> **Definition:** An interceptor is a function that runs for **every** HTTP request. Use it to add a token, log requests, or handle errors in one place.

**auth-interceptor.ts**

```typescript
import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token: string | null = localStorage.getItem('token');

  if (token) {
    // Requests can't be changed, so make a copy with the new header
    req = req.clone({ setHeaders: { Authorization: `Bearer ${token}` } });
  }

  return next(req); // 👈 send the request on
};
```

**app.config.ts**

```typescript
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './auth-interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor])), // 👈 register it
  ],
};
```

- Now **every** request gets `Authorization: Bearer <token>`, without changing any service.
- `req.clone()` is needed because a request can't be changed directly.
- `next(req)` passes the request to the next interceptor, or to the server.
- The **class-based** interceptor (`implements HttpInterceptor`) is the older way. You can see it in **Angular Interview → Coding Questions → HttpInterceptor**.

</td>
</tr>
</table>
