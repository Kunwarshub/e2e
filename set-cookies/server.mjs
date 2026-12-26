import http from 'node:http';

http
  .createServer((_request, response) => response.setHeader('content-type', 'text/html').end('<title>app</title>'))
  .listen(Number(process.env.PORT));
