# e2e repro: setCookies

A small project that shows one bug in [e2e](https://github.com/e2e-inc/e2e): `context.setCookies()` reports a bad cookie as `ENGINE_FAILURE`, exit code 3.

```
cd set-cookies
npm install
npx e2e-web install chromium
npx e2e run
```
