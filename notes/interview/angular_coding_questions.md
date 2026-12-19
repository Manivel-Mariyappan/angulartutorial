<p><a class="download-all" href="interview-notes/angular-coding-questions.zip" download>⬇ Download all 9 code screenshots (ZIP)</a></p>

## 1. Parent to Child Communication

<p><a class="download-one" href="interview-notes/coding/code-1.webp" download="angular-coding-1.webp">⬇ Download code screenshot 1</a></p>

Pass data from the parent to the child with `@Input()`.

**parent.component.ts**

```typescript
import { Component } from '@angular/core';

@Component({
  selector: 'app-parent',
  template: `
    <div>
      <app-child [message]="msg"></app-child>
    </div>
  `,
})
export class ParentComponent {
  msg = "Manivel";
}
```

**child.component.ts**

```typescript
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-child',
  template: `
    <div>{{ message }}</div>
  `,
})
export class ChildComponent {
  @Input() message = "";
}
```

## 2. Child to Parent Communication

<p><a class="download-one" href="interview-notes/coding/code-2.webp" download="angular-coding-2.webp">⬇ Download code screenshot 2</a></p>

Send data from the child to the parent with `@Output()` and `EventEmitter`.

**parent.component.ts**

```typescript
import { Component } from '@angular/core';

@Component({
  selector: 'app-parent',
  template: `
    <div>
      <app-child (handleDataChange)="getChildData($event)"></app-child>
    </div>
  `,
})
export class ParentComponent {
  getChildData(msg: string) {
    console.log(msg); // Output: Manivel
  }
}
```

**child.component.ts**

```typescript
import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-child',
  template: `
    <button (click)="handleClick()">Click Me!</button>
  `,
})
export class ChildComponent {
  @Output() handleDataChange = new EventEmitter<string>();

  handleClick() {
    this.handleDataChange.emit('Manivel');
  }
}
```

## 3. Communication Between Two Unrelated Components

<p><a class="download-one" href="interview-notes/coding/code-3.webp" download="angular-coding-3.webp">⬇ Download code screenshot 3</a></p>

Share data with a service and a `BehaviorSubject`.

**shared.service.ts**

```typescript
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SharedService {
  private msgSource = new BehaviorSubject<string>('');
  msg$ = this.msgSource.asObservable();

  updateMsg(msg: string) {
    this.msgSource.next(msg);
  }
}
```

**component-a.component.ts**

```typescript
import { Component } from '@angular/core';
import { SharedService } from './shared.service';

@Component({
  selector: 'app-a',
  template: `<button (click)="updateMsg()">Click Me!</button>`
})
export class ComponentA {
  constructor(private sharedService: SharedService) {}

  updateMsg() {
    this.sharedService.updateMsg('Manivel');
  }
}
```

**component-b.component.ts**

```typescript
import { Component, OnInit } from '@angular/core';
import { SharedService } from './shared.service';

@Component({
  selector: 'app-b',
  template: `<p>Check console for message</p>`
})
export class ComponentB implements OnInit {
  constructor(private sharedService: SharedService) {}

  ngOnInit(): void {
    this.sharedService.msg$.subscribe((msg: string) => {
      console.log('Received message in Component B:', msg);
    });
  }
}
```

## 4. Template-Driven Form

<p><a class="download-one" href="interview-notes/coding/code-4.webp" download="angular-coding-4.webp">⬇ Download code screenshot 4</a></p>

A login form with validation written in the HTML template.

**login.component.ts**

```typescript
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, NgIf],
  template: `
    <form #loginForm="ngForm" (ngSubmit)="login(loginForm)">
      <div>
        <input type="text" name="userName" placeholder="Enter Username" [(ngModel)]="userName"
          required email #userNameRef="ngModel">
        <div *ngIf="userNameRef.touched && userNameRef.invalid">
          <p *ngIf="userNameRef.errors?.['required']">Username is required</p>
          <p *ngIf="userNameRef.errors?.['email']">Enter a valid email</p>
        </div>
      </div>
      <div>
        <input type="password" name="password" placeholder="Enter Password" [(ngModel)]="password"
          required #passwordRef="ngModel">
        <div *ngIf="passwordRef.touched && passwordRef.invalid">
          <p *ngIf="passwordRef.errors?.['required']">Password is required</p>
        </div>
      </div>
      <button type="submit">Login</button>
    </form>
  `
})
export class LoginComponent {
  userName = '';
  password = '';

  login(form: any) {
    if (form.valid) {
      console.log('Form Submitted:', form.value);
      // Make API call here
    } else {
      console.log('Form is invalid');
    }
  }
}
```

## 5. Reactive Form

<p><a class="download-one" href="interview-notes/coding/code-5.webp" download="angular-coding-5.webp">⬇ Download code screenshot 5</a></p>

The same login form, with the form structure and validation in the TypeScript class.

**form.component.ts**

```typescript
import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="loginForm" (ngSubmit)="login(loginForm)">
      <!-- Username Field -->
      <div>
        <input type="text" placeholder="Enter Username" formControlName="userName" />
        <ng-container *ngIf="loginForm.get('userName')?.touched && loginForm.get('userName')?.invalid">
          <p *ngIf="loginForm.get('userName')?.hasError('required')">Username is required</p>
          <p *ngIf="loginForm.get('userName')?.hasError('email')">Username must be a valid email</p>
        </ng-container>
      </div>

      <!-- Password Field -->
      <div>
        <input type="password" placeholder="Enter Password" formControlName="password" />
        <ng-container *ngIf="loginForm.get('password')?.touched && loginForm.get('password')?.invalid">
          <p *ngIf="loginForm.get('password')?.hasError('required')">Password is required</p>
        </ng-container>
      </div>

      <button type="submit">Login</button>
    </form>
  `
})
export class FormComponent {
  loginForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.loginForm = this.fb.group({
      userName: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  login(form: FormGroup) {
    if (form.valid) {
      console.log(form.value);
      // Make API call here
    } else {
      form.markAllAsTouched();
    }
  }
}
```

> **Note:** this template uses `*ngIf`, so `NgIf` must also be added to `imports` for it to work.

## 6. Pure Pipe vs Impure Pipe

<p><a class="download-one" href="interview-notes/coding/code-6.webp" download="angular-coding-6.webp">⬇ Download code screenshot 6</a></p>

- **Pure pipe**: the default. Runs only when the input reference changes. Best for performance.
- **Impure pipe**: runs on every change detection cycle, even if the input reference doesn't change. Useful with mutable data (like arrays being updated).

**ReversePipe (Pure)**

```typescript
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'reverse',
  pure: true  // Optional, true by default
})
export class ReversePipe implements PipeTransform {
  transform(msg: string): string {
    return msg.split('').reverse().join('');
  }
}
```

**FruitImpurePipe (Impure: joins the fruit array)**

```typescript
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'fruitImpure',
  pure: false,
})
export class FruitImpurePipe implements PipeTransform {
  transform(fruits: string[]): string {
    return fruits.join(', ');
  }
}
```

**Component using both pipes**

```typescript
import { Component } from '@angular/core';

@Component({
  selector: 'app-fruit',
  template: `
    <div>
      <button (click)="addFruit()">Add Fruit</button>
      <p>Fruits: {{ fruitList | fruitImpure }}</p>
      <p>{{ message | reverse }}</p>
    </div>
  `
})
export class FruitComponent {
  message = "Manivel";
  fruitList = ['Apple', 'Banana', 'Mango'];

  addFruit() {
    this.fruitList.push('Orange');
  }
}
```

## 7. Custom Directive

<p><a class="download-one" href="interview-notes/coding/code-7.webp" download="angular-coding-7.webp">⬇ Download code screenshot 7</a></p>

Directives are used to manipulate the DOM, change element appearance or behavior, or add structural changes to the template.

**RedTextDirective**

```typescript
import { Directive, ElementRef } from '@angular/core';

@Directive({
  selector: '[appRedText]' // Usage: <p appRedText>Red Text</p>
})
export class RedTextDirective {
  constructor(el: ElementRef) {
    el.nativeElement.style.color = 'red';
  }
}
```

## 8. HttpInterceptor

<p><a class="download-one" href="interview-notes/coding/code-8.webp" download="angular-coding-8.webp">⬇ Download code screenshot 8</a></p>

Used to intercept and modify HTTP requests or responses globally, before they reach the server or the component. Common uses:

- Adding authentication tokens (e.g., JWT)
- Logging requests and responses
- Handling global errors
- Modifying request bodies or headers

**SimpleInterceptor**

```typescript
import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable()
export class SimpleInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    let modifiedRequest = req;

    if (req.body) {
      const modifiedBody = {
        ...req.body,
        newProperty: 'Value'
      };

      modifiedRequest = req.clone({
        body: modifiedBody
      });
    }

    return next.handle(modifiedRequest).pipe(
      catchError((error: HttpErrorResponse) => {
        console.error('HTTP Error:', error.message);
        return throwError(() => error);
      })
    );
  }
}
```

## 9. canActivate Route Guard

<p><a class="download-one" href="interview-notes/coding/code-9.webp" download="angular-coding-9.webp">⬇ Download code screenshot 9</a></p>

`canActivate` is a route guard used to control access to certain routes based on a condition (e.g., user authentication).

**AuthGuard**

```typescript
import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    const isLoggedIn = localStorage.getItem('authToken');
    if (isLoggedIn) {
      return true;
    } else {
      this.router.navigate(['/unauthorized']);
      return false;
    }
  }
}
```
