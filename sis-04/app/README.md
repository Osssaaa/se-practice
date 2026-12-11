# Smart Campus Room Availability

From `sis-04/app` with Node.js 24 and npm:

```sh
npm ci
npm run dev -- --host 127.0.0.1 --port 8062
npm test
npm run build
```

Run the development server in its own terminal. Use the local Vite URL to
choose attendees and equipment, pick a room and check a time. Room selection
refreshes a previously requested result without a second click. All four
rooms and existing bookings are fictional. Blocked rooms remain visible when
they match the filters and cannot report availability.
