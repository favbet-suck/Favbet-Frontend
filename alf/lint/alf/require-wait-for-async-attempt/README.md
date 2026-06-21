# require-wait-for-async-attempt

ESLint rule for require-wait-for-async-attempt:

Incorrect:

```js
asyncAttempt();
```

Correct:

```js
await asyncAttempt();
asyncAttempt().then()
```
