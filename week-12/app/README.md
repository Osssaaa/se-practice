# Smart Campus availability, code-based build

From this directory with Node.js 24 and npm:

```sh
npm ci
npm run dev -- --host 127.0.0.1 --port 8066
npm test
npm run build
```

Enter a start time, duration, current time and whether the room is blocked.
The page displays the Boolean verdict, its reason code and a message. The
fictional room's two existing bookings are read-only. Duration uses decimal
digits without a sign. The test suite retains the Week 11 baseline tests.
