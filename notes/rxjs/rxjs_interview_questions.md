## 1. What is RxJS?

RxJS (Reactive Extensions for JavaScript) is a library used to work with asynchronous data and events using **Observables**. It provides many **operators** to create, transform, filter and combine data streams.

```text
🎯 Memory Trick – Water Pipe
Imagine water flowing through a pipe.

🚰 Water
   ↓
[ Filter ]
   ↓
[ Clean ]
   ↓
[ Change ]
   ↓
🥤 Result

The water is the data.
The pipe is the RxJS pipeline.
The filters and transformations are RxJS operators.
```

The five essential concepts are Observable, Observer, Operators, Subscription and Subject.

## 2. Core Concepts

### Observable

An Observable is a stream that produces data over time.

```text
🎯 Memory Trick
Imagine a water tank supplying water through a pipe.

💧 Water Tank
     ↓
     💧
     ↓
     💧
     ↓
     💧
Water keeps coming.
👉 Observable = Water source
```

### Observer

An Observer listens to the Observable and receives the data it produces.

```text
🎯 Memory Trick
You put a bucket under the pipe.

💧 Water Source
     ↓
  🪣 Bucket
The bucket receives the water.
👉 Observer = Bucket receiving water
```

### Operators

Operators are functions used to transform, filter or control the data coming from an Observable.

```text
🎯 Memory Trick
Put a filter in the water pipe.

💧 Water
  ↓
🔧 Filter
  ↓
💧 Clean Water
The filter changes what comes through.
👉 Operator = Water filter/tool
```

### Subscription

A Subscription is the connection that lets you receive data from an Observable.

```text
🎯 Memory Trick
Imagine you open the tap.

💧 Water Tank
     ↓
   🚰 Tap
     ↓
   🪣 Bucket

Tap ON:   💧 → 🪣     Water comes.
Tap OFF:  🚫 💧 → 🪣  Water stops.
👉 Subscription = Opening the connection
```

### Subject

A Subject can receive data and broadcast it to multiple subscribers.

```text
🎯 Memory Trick
Imagine one water source connected to multiple pipes.

           🪣
           ↑
💧 Water → 🔵 → 🪣
           ↓
           🪣
One water source sends water to multiple buckets.
👉 Subject = Distributor
```

### Quick summary

```text
Observable produces → Observer receives → Operator changes
→ Subscription connects → Subject broadcasts
```

## 3. Creation Operators

Creation operators create an Observable from values, arrays, events, timers or functions: `of()`, `from()`, `fromEvent()`, `interval()`, `timer()`, `defer()`.

### of()

Creates an Observable that **emits the values you give it, one by one, and then completes**.

```text
of(1, 2, 3)
   ↓
1 → 2 → 3 → ✅

🧠 Memory Trick
of() = GIVE VALUES → Observable 📦
Values → Stream → Complete
```

### from()

Creates an Observable from an **existing** array, Promise, string or iterable, and emits its values one by one.

```text
from([1, 2, 3])
     ↓
1 → 2 → 3 → ✅

🧠 Memory Trick
from() = TAKE FROM EXISTING SOURCE → Observable 📦
Array / Promise / String → from() → Observable
Existing source → Stream → Complete
```

### fromEvent()

Creates an Observable from a **DOM event** such as click, keydown or mousemove.

```text
🖱 Click → Click → Click → Click
            ↓
        fromEvent()
            ↓
   Event → Event → Event → ...
👉 Every time the button is clicked, the Observable emits an event.

🧠 Memory Trick
fromEvent() = EVENT → Observable 🖱
Event happens → Emit value → Keep listening
```

### interval()

Creates an Observable that **emits increasing numbers again and again at a fixed time interval**.

```text
interval(1000)
      ↓
0 → 1 → 2 → 3 → 4 → 5 → ...
   (1 second each)
👉 interval(1000) emits a new value every 1 second.
👉 It keeps running until you unsubscribe.

🧠 Memory Trick
interval() = REPEAT → EVERY FIXED TIME ⏱️
Wait → Emit → Wait → Emit → Repeat 🔁
```

### timer()

Creates an Observable that **waits for a given time before emitting its first value**. It can then emit repeatedly if you give a second argument.

```text
timer(3000)
     ↓
Wait 3 seconds
     ↓
   0 → ✅               (emits once and completes)

timer(3000, 1000)
     ↓
Wait 3 seconds
     ↓
0 → 1 → 2 → 3 → ...    (then every 1 second)

🧠 Memory Trick
timer() = WAIT FIRST → THEN EMIT ⏳
interval() → Repeat after every interval 🔁
timer()    → Wait first, then emit ⏳
```

### defer()

Creates the Observable **only when someone subscribes** to it.

```text
defer(() => of(Math.random()))

defer()
   ↓
subscribe()
   ↓
Create Observable
   ↓
Generate value
👉 defer() waits until subscription before creating the Observable.
👉 Every new subscription creates a fresh Observable.

🧠 Memory Trick
defer() = WAIT → SUBSCRIBE → CREATE 🔄
```

## 4. Error Handling Operators

Operators used to catch, create and retry errors in an Observable stream: `catchError()`, `throwError()`, `retry()`.

### catchError()

Catches an error and lets you handle it or replace it with another Observable.

```text
Source → API Call
        ↓
     Error Occurs ❌
        ↓
     catchError()
        ↓
  Return Fallback Value
        ↓
   Data continues ✅
👉 It prevents the stream from stopping unexpectedly.

🧠 Memory Trick
catchError = CATCH THE ERROR 🪤
Error → Catch → Handle → Continue
```

### throwError()

Creates an Observable that **immediately throws an error**. Use it when you want to throw an error yourself.

```text
Source → API Call
        ↓
     Error Occurs ❌
        ↓
     throwError()
        ↓
   Error → Subscriber ❌

🧠 Memory Trick
throwError = THROW AN ERROR 💥
Create → Throw → Error
```

### retry()

**Automatically resubscribes** to the Observable when an error occurs. Useful for temporary failures like network errors.

```text
Source → API Call
        ↓
      Error ❌
        ↓
      retry()
        ↓
    Try Again 🔄
        ↓
    Success ✅

🧠 Memory Trick
retry = TRY AGAIN 🔄
Error → Retry → Try Again → Success
```

## 5. Transformation Operators

Used to change the data coming from an Observable into a new form: `map()`, `reduce()`.

### map()

Transforms **each** emitted value into another value. Every input value gives one output value.

```text
Source → 1 → 2 → 3 → 4
            ↓
     map(x => x * 2)
            ↓
     2 → 4 → 6 → 8 ✅

🧠 Memory Trick
map = CHANGE EACH VALUE 🔄
Input → Transform → New Value
```

### reduce()

Combines all values and gives **one final result** when the Observable completes.

```text
Source → 1 → 2 → 3 → 4
            ↓
reduce((total, x) => total + x, 0)
            ↓
          10 ✅

🧠 Memory Trick
reduce = COLLECT ALL → ONE FINAL VALUE 🧮
1 + 2 + 3 + 4 → 10
```

## 6. Filtering Operators

Filtering operators select, limit, skip or remove values from an Observable: `filter`, `take`, `skip`, `first`, `last`, `takeUntil`, `distinct`, `distinctUntilChanged`.

### filter()

Keeps only the values that match a condition.

```text
Source → 1 → 2 → 3 → 4 → 5 → 6
            ↓
  filter(n => n % 2 === 0)
            ↓
       2 → 4 → 6 ✅

🧠 Memory Trick
filter = CHECK → KEEP ✅
Keep if true → Ignore if false
```

### take()

Takes only the first **n** values, then completes.

```text
Source → 1 → 2 → 3 → 4 → 5
            ↓
         take(3)
            ↓
       1 → 2 → 3 ✅

🧠 Memory Trick
take = TAKE FIRST → STOP 🛑
```

### skip()

Skips the first **n** values and emits the rest.

```text
Source → 1 → 2 → 3 → 4 → 5
            ↓
         skip(2)
            ↓
       3 → 4 → 5 ✅

🧠 Memory Trick
skip = IGNORE FIRST → TAKE REST ⏭️
```

### first(), last(), distinct(), takeUntil()

- `first()` – takes the first value (or the first value that matches a condition).
- `last()` – takes the last value (or the last value that matches a condition).
- `distinct()` – removes duplicates and keeps only unique values.
- `takeUntil(notifier$)` – emits values until another Observable (the notifier) emits, then stops.

```text
first(x => x > 3):    1 → 2 → 3 → 4 → 5 → 6   →   4
last(x => x % 2 === 0): 1 → 2 → 3 → 4 → 5 → 6 →   6
distinct():           1 → 2 → 2 → 3 → 3 → 4   →   1 → 2 → 3 → 4
```

### distinctUntilChanged()

Ignores a value when it is the **same as the previous** value.

```text
Source → A → A → B → B → C → C → A
              ↓
   distinctUntilChanged()
              ↓
       A → B → C → A ✅
👉 Back-to-back duplicates are ignored.
👉 When the value changes, the new value is emitted.

🧠 Memory Trick
distinctUntilChanged = SAME → IGNORE | CHANGED → SEND 🔄
```

## 7. Combination Operators

Combination operators combine values from multiple Observables: `forkJoin`, `combineLatest`, `merge`, `concat`, `zip`, `withLatestFrom`.

### forkJoin()

Waits for **all Observables to complete**, then emits their **final values together**.

```text
1 → API-1 ─────────────→ 3 ✅
A → API-2 ───────→ C ✅
X → API-3 ──────────→ Z ✅
        ↓
    forkJoin()
        ↓
    [3, C, Z] ✅

🧠 Memory Trick
forkJoin = ALL finish → FINAL values together 🤝
Wait for all → Take final values → Give one result
```

### combineLatest()

Combines the **latest value from each Observable** whenever **any one** of them emits.

```text
A → 1 → 2 → 3
B → A → B → C
      ↓
combineLatest()
      ↓
[1, A] → [2, A] → [2, B] → [3, B] → [3, C] ✅
👉 It waits until all Observables emit once.
👉 After that, whenever any Observable emits, it combines that value
   with the latest values from the others.

🧠 Memory Trick
combineLatest = ANY changes → ALL latest 🔗
```

### merge()

Mixes multiple Observables into **one** and emits values **as soon as any source emits**. It does not wait for one to complete.

```text
A → 1 → 2 → 3
B → A → B → C
      ↓
   merge()
      ↓
1 → A → 2 → B → 3 → C

🧠 Memory Trick
merge = MIX EVERYTHING → ONE STREAM 🔀
```

### concat()

Runs Observables **one after another**. The next one starts only after the previous one completes.

```text
A → 1 → 2 → 3 → ✅
B → A → B → C → ✅
C → X → Y → Z → ✅
      ↓
   concat()
      ↓
1 → 2 → 3 → A → B → C → X → Y → Z

🧠 Memory Trick
concat = ONE AFTER ANOTHER → QUEUE 🚶
Finish A → Start B → Finish B → Start C
```

### zip()

Pairs values **by position**: 1st with 1st, 2nd with 2nd, 3rd with 3rd.

```text
A → 1 → 2 → 3
B → A → B → C
      ↓
    zip()
      ↓
[1, A] → [2, B] → [3, C] ✅

🧠 Memory Trick
zip = MATCH SAME POSITION → PAIR 🤝
```

### withLatestFrom()

Whenever the **main** Observable emits, it takes the **latest value from another** Observable.

```text
Main  → 1 → 2 → 3
Other → A → B → C
        ↓
  withLatestFrom()
        ↓
Main emits 1 → [1, A] ✅
Main emits 2 → [2, B] ✅
Main emits 3 → [3, C] ✅
👉 The main Observable decides when a result happens.
👉 The other Observable only provides its latest value.

🧠 Memory Trick
withLatestFrom = MAIN sends → TAKE LATEST 📌
```

## 8. Flattening Operators

Flattening operators handle Observables inside Observables (for example, an API call for each value) and turn them into one stream: `switchMap`, `mergeMap`, `concatMap`, `exhaustMap`.

### switchMap()

Switches to the **latest** inner Observable and stops listening to the previous one.

```text
1 → API-1 → ❌
2 → API-2 → ❌
3 → API-3 → ✅
When 2 arrives, it switches from API-1 to API-2.
When 3 arrives, it switches to API-3.
👉 Only the latest one matters. (Use for: search / typeahead)

🧠 Memory Trick
switchMap = Switch to Latest 🔄
New value → Switch → Previous stops → Latest continues
```

### mergeMap()

Subscribes to every inner Observable **immediately**, so many can run **at the same time**.

```text
1 → API-1 ─────────→ ✅
2 → API-2 ───→ ✅
3 → API-3 ───────────→ ✅
👉 It does not wait for the previous one to finish.

🧠 Memory Trick
mergeMap = Run Together 🏃🏃🏃
New value → Start immediately → Don't cancel previous
```

### concatMap()

Handles inner Observables **one at a time, in order**. Each waits for the previous one to complete.

```text
1 → API-1 → ✅
          ↓
2 → API-2 → ✅
          ↓
3 → API-3 → ✅

🧠 Memory Trick
concatMap = Queue 🚶🚶🚶
One by one → In order → Wait
```

### exhaustMap()

**Ignores new values** while the current inner Observable is still running.

```text
1 → API-1 ─────────────→ ✅
2 → ❌ Ignored
3 → ❌ Ignored
4 → ❌ Ignored
      API-1 finishes
5 → API-5 ─────────────→ ✅
👉 Use for: login / submit buttons (prevents double clicks)

🧠 Memory Trick
exhaustMap = BUSY → IGNORE 🚫
Busy → Ignore new → Finish → Accept next
```

### Quick summary

```text
🔄 switchMap  → Latest wins – stops listening to the previous inner Observable.
🏃 mergeMap   → All run together – runs inner Observables at the same time.
🚶 concatMap  → One by one – waits for the previous one to complete.
🚫 exhaustMap → Busy → Ignore – ignores new values while the current one runs.
```

## 9. Utility Operators

Helper operators for side effects, cleanup and time control: `tap()`, `finalize()`, `delay()`, `timeout()`.

### tap()

Does a side effect **without changing** the data. Use it for logging, debugging, or showing/hiding a loader.

```text
Source → API Call
        ↓
     Response
        ↓
      tap()
        ↓
Log / Debug / Show Loader
        ↓
     Subscriber

🧠 Memory Trick
tap() = WATCH / DO SOMETHING
Receive → Tap → Continue
```

### finalize()

Runs a function when the Observable **completes, errors, or is unsubscribed**. Used for cleanup.

```text
Source → API Call
        ↓
     Response
        ↓
     Subscriber
        ↓
    finalize()
        ↓
 Hide Loading Spinner
👉 It runs whether the Observable succeeds or fails.

🧠 Memory Trick
finalize() = CLEAN UP AT THE END 🧹
Start → Process → Finish → Cleanup
```

### delay()

Delays each emitted value by a given time. Useful for testing loading states or animations.

```text
Source → API Call
        ↓
     Response
        ↓
    delay(2000)
        ↓
  Wait 2 Seconds ⏳
        ↓
     Subscriber

🧠 Memory Trick
delay() = WAIT ⏳
Value → Wait → Subscriber
```

### timeout()

Throws an error if the Observable does **not emit within the given time**. Stops an API call from waiting forever.

```text
Source → API Call
        ↓
      Wait ⏳
        ↓
   timeout(5000)
        ↓
 5 Seconds Passed
        ↓
     Error ❌
        ↓
     Subscriber

🧠 Memory Trick
timeout() = WAIT TOO LONG → ERROR ⏰❌
Start → Wait → Time Exceeded → Error
```
