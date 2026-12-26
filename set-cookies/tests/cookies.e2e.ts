import { test } from '@e2e-dev/web';

const cookies = {
  'a value with an attribute pasted in': { domain: 'localhost', name: 'session', value: 'abc123; Path=/' },
  'a value with a line break': { domain: 'localhost', name: 'session', value: 'abc123\n' },
  'a name with a value pasted in': { domain: 'localhost', name: 'session=abc123', value: '' },
  'a path without a leading slash': { domain: 'localhost', path: 'account', name: 'session', value: 'abc123' },
};

for (const [title, cookie] of Object.entries(cookies)) {
  test(title, async ({ context }) => {
    await context.setCookies([cookie]);
  });
}
