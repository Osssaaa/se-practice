# Node-RED recording booth quote

Node-RED is free, open-source and runs locally. The export uses built-in HTTP,
Change and Switch nodes with JSONata expressions. No Function nodes, added
palettes, hosted account, paid plan or third-party service is required.

From `sis-06` with Node.js 24 and npm, run:

```sh
dependency_dir=/workspace/scratch/sis-06-node-red
mkdir -p "$dependency_dir" /workspace/scratch/npm-cache
cp lowcode/package.json lowcode/package-lock.json "$dependency_dir/"
npm ci --prefix "$dependency_dir" --cache /workspace/scratch/npm-cache --no-audit --no-fund
runtime_dir=$(mktemp -d)
cp lowcode/flows.json "$runtime_dir/flows.json"
"$dependency_dir/node_modules/.bin/node-red" --userDir "$runtime_dir" --settings "$PWD/lowcode/settings.js"
```

Open the local editor at `http://127.0.0.1:8061/editor/`, or call the HTTP endpoint
`/quote?minutes=60&rate=2.50&available=yes` on port 8061. To edit the flow visually,
use the editor menu to import the export, or open the supplied copy directly.
Export reviewed changes from the editor to `flows.json`.

The demo binds to loopback. The editor is deliberately unauthenticated for
local use, and the supplied flow has no credentials. Stop Node-RED with Ctrl+C.
