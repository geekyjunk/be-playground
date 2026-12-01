# init-backend

Learning Node.js. One Express app; each topic is a folder in `src/` that exports a Router.

```bash
npm run dev    # http://localhost:8000
```

## Topics

| Topic | Folder | Try it |
|---|---|---|
| Streams | [src/streams](src/streams) | `/streams/read-file`, `/streams/manual`, `/streams/pipe` |

## Adding a new topic

1. Create `src/<topic>/index.js` that exports an `express.Router()`
2. Mount it in [src/app.js](src/app.js): `app.use("/<topic>", require("./<topic>"))`
3. Add a row to the table above
