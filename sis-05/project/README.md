# Smart Campus booking

`canBook(bookings, request)` checks whether a room is available for an interval
within opening hours. The request needs finite endpoints and a nonblank room
identifier. Use Node.js 24 with npm. From this directory:

```sh
npm ci --cache /workspace/scratch/sis05-npm --no-audit --no-fund
npm test
./node_modules/.bin/tsc --noEmit
npm test -- -t T01
```

On a machine without `/workspace/scratch`, supply a writable npm cache path
or use `npm ci` with your default cache. The last command runs a representative
call through Vitest. This library has no standalone server or distribution build.
The suite uses only fictional room identifiers and schedules.
