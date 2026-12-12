# Smart Campus in Node-RED

Free Node-RED 5.0.10, self-hosted. The flow export contains the HTTP,
Template, Change, Switch and Response nodes. The rules are in JSONata.
The HTML template binds form controls to the local flow and renders text.

From week-12 with Node.js 24 and npm:

```sh
builder_dir=$(mktemp -d)
cp lowcode/package.json lowcode/package-lock.json "$builder_dir/"
npm ci --prefix "$builder_dir"
runtime_dir=$(mktemp -d)
cp lowcode/flows.json "$runtime_dir/flows.json"
"$builder_dir/node_modules/.bin/node-red" --userDir "$runtime_dir" --settings "$PWD/lowcode/settings.js"
```

Use port 8067 on loopback. The page is at /, editor is at /editor/, and
the read-only schedule is at /bookings. No extra palettes or credentials
are required. The editor has no login for this disposable local demo.
