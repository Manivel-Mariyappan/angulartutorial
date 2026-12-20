<table>
<tr>
<td valign="top" width="200">

**Topics**

- [What are Forms](#what-are-forms)
- [Template-Driven or Reactive](#template-driven-or-reactive)
- [Setting Up Forms](#setting-up-forms)
- [Template-Driven Forms](#template-driven-forms)
- [Reactive Forms](#reactive-forms)
- [Built-in Validators (Reactive)](#built-in-validators-reactive-forms)
- [Showing Error Messages](#showing-error-messages)
- [Custom Validators](#custom-validators)
- [FormArray: Dynamic Fields](#formarray-dynamic-fields)
- [Reading and Updating Values](#reading-and-updating-values)

</td>
<td valign="top">

## What are Forms

> **Definition:** Forms let the user **type or pick values**, check them, and send them to your code. Angular gives you two ways to build them.

- Each input is a **control**: it holds one value and its state (valid, touched, dirty).
- A **group** holds several controls, like a whole sign-up form.
- Angular adds CSS classes for you: `ng-valid`, `ng-invalid`, `ng-touched`, `ng-dirty`.

## Template-Driven or Reactive

| | Template-driven | Reactive |
|---|---|---|
| Where the form is built | In the **HTML** (`ngModel`) | In the **TypeScript** class |
| Setup module | `FormsModule` | `ReactiveFormsModule` |
| Best for | Small, simple forms | Bigger forms, complex rules, tests |

Learn both, but most real Angular projects use **Reactive forms** for anything bigger than a login box.

## Setting Up Forms

> **Definition:** Each form style lives in its own module. Import the one you need into the **standalone component**.

```typescript
// Template-driven
import { FormsModule } from '@angular/forms';

// Reactive
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-signup',
  imports: [FormsModule],          // or ReactiveFormsModule
  templateUrl: './signup.html',
})
export class Signup {}
```

- Without the import you get an error like **"Can't bind to 'ngModel'"** or **"Can't bind to 'formGroup'"**.

## Template-Driven Forms

> **Definition:** You describe the form in the HTML with `ngModel`. Angular keeps the values in a plain object, and the template does most of the work.

We build a sign-up form in six steps.

### Step 1: Import the module

Import `FormsModule` into the component. It gives you `ngModel` and `ngForm`.

```typescript
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-signup',
  imports: [FormsModule],        // 👈 step 1: enables template-driven forms
  templateUrl: './signup.html',
})
export class Signup {}
```

- Without it you get **"Can't bind to 'ngModel'"**.

### Step 2: Design the HTML

First write the form as plain HTML. Angular is not involved yet.

```html
<form>
  <label>
    First name
    <input type="text" />
  </label>

  <label>
    Email
    <input type="email" />
  </label>

  <button type="submit">Sign up</button>
</form>
```

### Step 3: Make the form an Angular form with `#f="ngForm"`

Add a template reference variable to the `<form>` tag:

```html
<form #f="ngForm" (ngSubmit)="submit(f)">
  ...
</form>
```

- `#f` creates a name for the form, so you can use it in the template.
- `="ngForm"` tells Angular to attach its `NgForm` directive to this `<form>`.
- Now Angular tracks the **whole form**: `f.valid`, `f.invalid`, `f.touched`.
- `(ngSubmit)="submit(f)"` runs your method when the form is submitted, and passes the form to it.

### Step 4: Register each control with `name` and `ngModel`

Every input becomes a **control** in two steps:

1. Add `name="..."`. This is the key Angular uses for the control.
2. Add `[(ngModel)]` to link the input to the data.

```html
<input name="firstName" [(ngModel)]="model.firstName" />
```

To check one control's state, add a second template reference with `="ngModel"`:

```html
<input name="firstName" [(ngModel)]="model.firstName" #fn="ngModel" />
```

- `#fn="ngModel"` gives you the control, so you can read `fn.touched`, `fn.invalid` and `fn.errors` in the template.
- `[(ngModel)]` is two-way binding: the input and `model.firstName` stay in sync.

```text
🎯 Memory Trick – Register a Control
name="..."        → the control's name (required)
[(ngModel)]="..." → connects the input to the data
#x="ngModel"      → gives you the control to check
```

### Step 5: Add validation rules and the data model

Add the rules as attributes on the input, and keep the data in a plain object in TypeScript:

```html
<input name="firstName" [(ngModel)]="model.firstName" required minlength="2" maxlength="20" #fn="ngModel" />
```

```typescript
export class Signup {
  model = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    interests: '',
    gender: '',
  };

  submit(form: NgForm): void {
    if (form.invalid) {
      form.form.markAllAsTouched(); // show every error, even on fields the user never visited
      return;
    }
    console.log(this.model);
  }
}
```

- The rules (`required`, `minlength`, ...) are listed in [Template-driven validation](#template-driven-validation) below.
- `NgForm` is the type of `f`, so import it too: `import { FormsModule, NgForm } from '@angular/forms';`.
- `form.form` is the underlying form group. `markAllAsTouched()` marks every field as touched, so all error messages show when the user submits an invalid form, even on fields they never visited.

### Step 6: Show errors and disable the button

Show a message only after the user has touched the field, and disable the button while the form is invalid:

```html
@if (fn.touched && fn.invalid) {
  @if (fn.errors?.['required']) {
    <p class="error">First name is required.</p>
  }
  @if (fn.errors?.['minlength']) {
    <p class="error">At least 2 letters.</p>
  }
}

<button type="submit" [disabled]="f.invalid">Sign up</button>
```

### Full example

This puts the six steps together, with all the fields: first name, last name, email, phone, personal interests and gender.

**signup.html**

```html
<form #f="ngForm" (ngSubmit)="submit(f)">

  <!-- First name: required, 2 to 20 letters -->
  <label>
    First name
    <input name="firstName" [(ngModel)]="model.firstName" required minlength="2" maxlength="20" #fn="ngModel" />
  </label>
  @if (fn.touched && fn.invalid) {
    @if (fn.errors?.['required']) {
      <p class="error">First name is required.</p>
    }
    @if (fn.errors?.['minlength']) {
      <p class="error">At least 2 letters.</p>
    }
    @if (fn.errors?.['maxlength']) {
      <p class="error">At most 20 letters.</p>
    }
  }

  <!-- Last name: required, up to 20 letters -->
  <label>
    Last name
    <input name="lastName" [(ngModel)]="model.lastName" required maxlength="20" #ln="ngModel" />
  </label>
  @if (ln.touched && ln.invalid) {
    @if (ln.errors?.['required']) {
      <p class="error">Last name is required.</p>
    }
    @if (ln.errors?.['maxlength']) {
      <p class="error">At most 20 letters.</p>
    }
  }

  <!-- Email: required and must look like an email -->
  <label>
    Email
    <input name="email" [(ngModel)]="model.email" required email maxlength="60" #em="ngModel" />
  </label>
  @if (em.touched && em.invalid) {
    @if (em.errors?.['required']) {
      <p class="error">Email is required.</p>
    }
    @if (em.errors?.['email']) {
      <p class="error">Enter a valid email, like name@example.com.</p>
    }
  }

  <!-- Phone: required, exactly 10 digits (pattern validation) -->
  <label>
    Phone
    <input name="phone" [(ngModel)]="model.phone" required pattern="[0-9]{10}" #ph="ngModel" />
  </label>
  @if (ph.touched && ph.invalid) {
    @if (ph.errors?.['required']) {
      <p class="error">Phone number is required.</p>
    }
    @if (ph.errors?.['pattern']) {
      <p class="error">Enter exactly 10 digits, with no spaces or symbols.</p>
    }
  }

  <!-- Personal interests: required, 10 to 200 characters -->
  <label>
    Personal interests
    <textarea name="interests" [(ngModel)]="model.interests" required minlength="10" maxlength="200" #it="ngModel"></textarea>
  </label>
  <p class="counter">{{ model.interests.length }} / 200</p>
  @if (it.touched && it.invalid) {
    @if (it.errors?.['required']) {
      <p class="error">Tell us a little about your interests.</p>
    }
    @if (it.errors?.['minlength']) {
      <p class="error">At least 10 characters.</p>
    }
    @if (it.errors?.['maxlength']) {
      <p class="error">At most 200 characters.</p>
    }
  }

  <!-- Gender: pick one. Radio buttons share the same name. -->
  <fieldset>
    <legend>Gender</legend>
    <label><input type="radio" name="gender" value="Female" [(ngModel)]="model.gender" required #g="ngModel" /> Female</label>
    <label><input type="radio" name="gender" value="Male" [(ngModel)]="model.gender" required /> Male</label>
    <label><input type="radio" name="gender" value="Other" [(ngModel)]="model.gender" required /> Other</label>
  </fieldset>
  @if (g.touched && g.invalid) {
    <p class="error">Please select a gender.</p>
  }

  <button type="submit" [disabled]="f.invalid">Sign up</button>
</form>
```

**signup.ts**

```typescript
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-signup',
  imports: [FormsModule],
  templateUrl: './signup.html',
})
export class Signup {
  model = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    interests: '',
    gender: '',
  };

  submit(form: NgForm): void {
    if (form.invalid) {
      form.form.markAllAsTouched(); // show every error, even on fields the user never visited
      return;
    }
    console.log(this.model);
  }
}
```

- `pattern="[0-9]{10}"` means exactly 10 digits. Angular adds the `^` and `$` anchors for you, so the whole value must match.
- `minlength` and `maxlength` count characters. `maxlength` also stops the user typing more.
- Radio buttons with the same `name` form one group. Only one can be chosen, and `required` on the group means one must be picked.
- `fn.errors?.['required']` reads one rule. The `?.` avoids an error while the control has no errors.

### Template-driven validation

In template-driven forms, the rules are **attributes** on the input:

| Attribute | Checks |
|---|---|
| `required` | Value is not empty |
| `minlength="3"` | At least 3 characters |
| `maxlength="20"` | At most 20 characters |
| `email` | Looks like an email address |
| `pattern="[0-9]+"` | Matches a regular expression |

```html
<input name="age" [(ngModel)]="model.age" required min="18" #a="ngModel" />
@if (a.touched && a.hasError('required')) {
  <p class="error">Age is required.</p>
}
```

- The error check is the same as in reactive forms: `hasError('key')` on the `ngModel` reference.

```text
🎯 Memory Trick – Template-Driven
Put the rules in the HTML (required, minlength).
Put the data in a plain object (model).
ngModel = the wire that connects them.
```

## Reactive Forms

> **Definition:** You build the form in TypeScript with `FormGroup` and `FormControl`. The template only **connects** to that model.

### Step 1: Import the module

Import `ReactiveFormsModule` into the component. It gives you `[formGroup]` and `formControlName`.

```typescript
import { Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-signup',
  imports: [ReactiveFormsModule],   // 👈 step 1: enables reactive forms
  templateUrl: './signup.html',
})
export class Signup {}
```

- Without it you get **"Can't bind to 'formGroup'"**.

### Using one FormControl on its own

You do not always need a group. For a single input, create one `FormControl` and bind it with `[formControl]`:

**search.ts**

```typescript
import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-search',
  imports: [ReactiveFormsModule],
  templateUrl: './search.html',
})
export class Search {
  search = new FormControl('', [Validators.required, Validators.minLength(2)]);
}
```

**search.html**

```html
<input [formControl]="search" placeholder="Search..." />

@if (search.touched && search.hasError('required')) {
  <p class="error">Type something to search.</p>
}
@if (search.hasError('minlength')) {
  <p class="error">At least 2 characters.</p>
}

<p>You typed: {{ search.value }}</p>
```

- `[formControl]="search"` binds the input to this one control. There is no `formGroup` and no `formControlName`.
- `new FormControl('', [validators])` takes the start value and the rules.
- Read the value with `search.value`, and check its state with `search.valid`, `search.touched` and `search.hasError(...)`.

We build the same sign-up form in steps 2 to 6, so you can compare it with the template-driven version.

### Step 2: Build the form model in TypeScript

Create the form with `FormBuilder`. Each entry is `name: [startValue, [validators]]`.

```typescript
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-signup',
  imports: [ReactiveFormsModule],
  templateUrl: './signup.html',
})
export class Signup {
  private fb: FormBuilder = inject(FormBuilder);

  form = this.fb.group({
    firstName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(20)]],
    lastName: ['', [Validators.required, Validators.maxLength(20)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(60)]],
    phone: ['', [Validators.required, Validators.pattern('[0-9]{10}')]],
    interests: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(200)]],
    gender: ['', [Validators.required]],
  });
}
```

- The rules sit in TypeScript, next to the data. The template does not change them.
- `Validators.pattern('[0-9]{10}')` means exactly 10 digits. Angular adds the `^` and `$` anchors for you.

### Step 3: Connect the form with `[formGroup]`

Bind the `<form>` to the `form` object, and handle the submit:

```html
<form [formGroup]="form" (ngSubmit)="submit()">
  ...
</form>
```

- `[formGroup]="form"` links the `<form>` to the `form` object in TypeScript.
- `(ngSubmit)="submit()"` runs your method when the form is submitted.
- There is **no** `#f="ngForm"` and **no** `ngModel` here. The TypeScript object is the source of truth.

### Step 4: Register each control with `formControlName`

Each input gets `formControlName`, with the same name as the key in the group:

```html
<input formControlName="firstName" />
```

- `formControlName="firstName"` links this input to `form.controls.firstName`.
- Radio buttons share one `formControlName`. Each one gives its own `value`:

```html
<input type="radio" formControlName="gender" value="Female" /> Female
<input type="radio" formControlName="gender" value="Male" /> Male
```

```text
🎯 Memory Trick – Register a Control (Reactive)
formControlName="x" → the name must match the key in the group
No name attribute, no ngModel, no #ref
```

### Step 5: Show errors from the controls

Read each control through `form.controls` in the template. Show a message only after the field is touched:

```html
@if (form.controls.firstName.touched && form.controls.firstName.invalid) {
  @if (form.controls.firstName.hasError('required')) {
    <p class="error">First name is required.</p>
  }
  @if (form.controls.firstName.hasError('minlength')) {
    <p class="error">At least 2 letters.</p>
  }
}
```

- `hasError('key')` checks one rule, the same as in the validation section above.
- `form.controls.firstName` is the control for the `firstName` field, so you can check its state directly.

### Step 6: Submit, and disable the button while invalid

```typescript
submit(): void {
  if (this.form.invalid) {
    this.form.markAllAsTouched(); // show every error, even on fields never visited
    return;
  }
  console.log(this.form.value);
}
```

```html
<button type="submit" [disabled]="form.invalid">Sign up</button>
```

- `markAllAsTouched()` shows every error on the first submit, the same as in the template-driven version.
- `this.form.value` holds the current values of all the fields.

### Full example

This puts the six steps together, with all the fields.

**signup.ts**

```typescript
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-signup',
  imports: [ReactiveFormsModule],
  templateUrl: './signup.html',
})
export class Signup {
  private fb: FormBuilder = inject(FormBuilder);

  form = this.fb.group({
    firstName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(20)]],
    lastName: ['', [Validators.required, Validators.maxLength(20)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(60)]],
    phone: ['', [Validators.required, Validators.pattern('[0-9]{10}')]],
    interests: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(200)]],
    gender: ['', [Validators.required]],
  });

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    console.log(this.form.value);
  }
}
```

**signup.html**

```html
<form [formGroup]="form" (ngSubmit)="submit()">

  <!-- First name: required, 2 to 20 letters -->
  <label>
    First name
    <input formControlName="firstName" />
  </label>
  @if (form.controls.firstName.touched && form.controls.firstName.invalid) {
    @if (form.controls.firstName.hasError('required')) {
      <p class="error">First name is required.</p>
    }
    @if (form.controls.firstName.hasError('minlength')) {
      <p class="error">At least 2 letters.</p>
    }
    @if (form.controls.firstName.hasError('maxlength')) {
      <p class="error">At most 20 letters.</p>
    }
  }

  <!-- Last name: required, up to 20 letters -->
  <label>
    Last name
    <input formControlName="lastName" />
  </label>
  @if (form.controls.lastName.touched && form.controls.lastName.invalid) {
    @if (form.controls.lastName.hasError('required')) {
      <p class="error">Last name is required.</p>
    }
    @if (form.controls.lastName.hasError('maxlength')) {
      <p class="error">At most 20 letters.</p>
    }
  }

  <!-- Email: required and must look like an email -->
  <label>
    Email
    <input formControlName="email" />
  </label>
  @if (form.controls.email.touched && form.controls.email.invalid) {
    @if (form.controls.email.hasError('required')) {
      <p class="error">Email is required.</p>
    }
    @if (form.controls.email.hasError('email')) {
      <p class="error">Enter a valid email, like name@example.com.</p>
    }
  }

  <!-- Phone: required, exactly 10 digits (pattern validation) -->
  <label>
    Phone
    <input formControlName="phone" />
  </label>
  @if (form.controls.phone.touched && form.controls.phone.invalid) {
    @if (form.controls.phone.hasError('required')) {
      <p class="error">Phone number is required.</p>
    }
    @if (form.controls.phone.hasError('pattern')) {
      <p class="error">Enter exactly 10 digits, with no spaces or symbols.</p>
    }
  }

  <!-- Personal interests: required, 10 to 200 characters -->
  <label>
    Personal interests
    <textarea formControlName="interests"></textarea>
  </label>
  <p class="counter">{{ form.controls.interests.value.length }} / 200</p>
  @if (form.controls.interests.touched && form.controls.interests.invalid) {
    @if (form.controls.interests.hasError('required')) {
      <p class="error">Tell us a little about your interests.</p>
    }
    @if (form.controls.interests.hasError('minlength')) {
      <p class="error">At least 10 characters.</p>
    }
    @if (form.controls.interests.hasError('maxlength')) {
      <p class="error">At most 200 characters.</p>
    }
  }

  <!-- Gender: pick one. Radio buttons share the same control. -->
  <fieldset>
    <legend>Gender</legend>
    <label><input type="radio" formControlName="gender" value="Female" /> Female</label>
    <label><input type="radio" formControlName="gender" value="Male" /> Male</label>
    <label><input type="radio" formControlName="gender" value="Other" /> Other</label>
  </fieldset>
  @if (form.controls.gender.touched && form.controls.gender.invalid) {
    <p class="error">Please select a gender.</p>
  }

  <button type="submit" [disabled]="form.invalid">Sign up</button>
</form>
```

- `FormBuilder` is a shortcut: `['', [validators]]` means "start value, then the rules".
- `form.controls.interests.value.length` reads the current value, so the counter updates as the user types.

```text
🎯 Memory Trick – Reactive
The form lives in TypeScript (the model).
The template only plugs into it: [formGroup] and formControlName.
```

## Built-in Validators (Reactive Forms)

> These are the `Validators` functions used in **reactive** forms. Template-driven forms use the attributes shown above.

| Validator | Checks |
|---|---|
| `Validators.required` | Value is not empty |
| `Validators.minLength(n)` | At least n characters |
| `Validators.maxLength(n)` | At most n characters |
| `Validators.min(n)` / `Validators.max(n)` | Number range |
| `Validators.email` | Looks like an email address |
| `Validators.pattern(regex)` | Matches a regular expression |

```typescript
password: ['', [Validators.required, Validators.minLength(8), Validators.pattern(/\d/)]],
```

- Add several validators in the array. All of them must pass.
- Validators run again every time the value changes.

## Showing Error Messages

> **Definition:** Each control has an `errors` object. A key like `required` only exists when that rule fails.

```html
@if (name.touched && name.hasError('required')) {
  <p class="error">Name is required.</p>
}
@if (name.touched && name.hasError('minlength')) {
  <p class="error">At least {{ name.getError('minlength').requiredLength }} letters.</p>
}
```

- Show errors only after the user has **touched** the field. Otherwise the form starts red.
- `hasError('key')` checks one rule. `getError('key')` gives its details, such as the required length.
- `control.invalid` is `true` when any rule fails.

## Custom Validators

> **Definition:** A custom validator is a **function** that gets a control and returns `null` when the value is fine, or an error object when it is not.

```typescript
import { AbstractControl, ValidationErrors } from '@angular/forms';

// Only allow names that do not contain numbers
export function noNumbers(control: AbstractControl): ValidationErrors | null {
  return /\d/.test(control.value) ? { noNumbers: true } : null;
}
```

```typescript
name: ['', [Validators.required, noNumbers]],
```

## FormArray: Dynamic Fields

> **Definition:** A `FormArray` is a list of rows that you can **add to** and **remove from** while the user works. Each row is a small `FormGroup` with its own fields, like a list of skills.

Each skill row has three fields: **name**, **level** and **years**.

```typescript
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-skills',
  imports: [ReactiveFormsModule],
  templateUrl: './skills.html',
})
export class Skills {
  private fb: FormBuilder = inject(FormBuilder);

  // One row = one skill with three fields
  createSkill() {
    return this.fb.group({
      name: ['', Validators.required],
      level: ['Beginner', Validators.required],
      years: [1, [Validators.required, Validators.min(0), Validators.max(50)]],
    });
  }

  skills = this.fb.array([this.createSkill()]); // start with one row

  addSkill(): void {
    this.skills.push(this.createSkill());
  }

  removeSkill(index: number): void {
    this.skills.removeAt(index);
  }
}
```

```html
<form>
  @for (row of skills.controls; track $index; let i = $index) {
    <div [formGroup]="row" class="skill-row">
      <input formControlName="name" placeholder="Skill" />

      <select formControlName="level">
        <option value="Beginner">Beginner</option>
        <option value="Intermediate">Intermediate</option>
        <option value="Expert">Expert</option>
      </select>

      <input type="number" formControlName="years" placeholder="Years" />

      <button type="button" (click)="removeSkill(i)">Remove</button>

      @if (row.controls.name.touched && row.controls.name.hasError('required')) {
        <p class="error">Enter a skill name.</p>
      }
      @if (row.controls.years.hasError('max')) {
        <p class="error">Years must be 50 or less.</p>
      }
    </div>
  }

  <button type="button" (click)="addSkill()">Add skill</button>
</form>
```

- `[formGroup]="row"` connects each row to its own group. The fields inside use `formControlName`, as in the main form.
- `skills.controls` is the list of rows you loop over. `track $index` keeps the inputs stable when a row is removed.
- `addSkill()` pushes a new row, and `removeSkill(i)` removes the row at that index.
- The validators work the same way on every row, because each row is built by `createSkill()`.

## Reading and Updating Values

| Method | What it does |
|---|---|
| `form.value` | Current values. Disabled fields are left out. |
| `form.getRawValue()` | All values, including disabled fields. |
| `form.setValue({...})` | Set **every** field. Missing field = error. |
| `form.patchValue({...})` | Set **some** fields. Good for loading data. |
| `form.reset()` | Clear values and reset the states. |
| `form.valueChanges` | Observable: fires on each change. |

```typescript
// Fill the form with data from a server
this.form.patchValue({ name: 'Mani', email: 'mani@example.com' });

// Run code on every change
this.form.valueChanges.subscribe((value) => console.log(value));
```

- Use `patchValue` when you have only some fields. Use `setValue` only when you have all of them.
- Call `reset()` after a successful save to clear the form.

</td>
</tr>
</table>
