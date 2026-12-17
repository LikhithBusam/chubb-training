# Coverwell insurance demo

A basic Angular insurance website. Policy information is fictional and loaded from a local JSON file; there is no backend, quote, purchase, or claims functionality.

## Run locally

```bash
npm install
npm start
```

Open `http://localhost:4200/`. Run `npm test -- --watch=false` for the route tests and `npm run build` for a production build.

## Pages

| Route | Purpose |
| --- | --- |
| `/home` | Welcome page |
| `/policies` | List example insurance policies |
| `/policy-details/:id` | Show a policy or a message if the ID is unknown |
| `/about` | Information about this demo |
| `/` | Redirect to `/home` |
| Other paths | Page not found |

## Project structure

- `src/app/components`: one component for each page.
- `src/app/models`: the policy data shape.
- `src/app/services`: loads the sample policy data and finds policies by ID.
- `src/app/pipes`: formatting used in the policy list.
- `src/app/directives`: accessible labels for policy detail links.
- `src/app/interceptors`: adds a default `Accept` header, logs request duration, and logs HTTP errors before passing them to the caller.
- `public/data/policies.json`: example policy data served as a local HTTP resource.
- `src/app/app.routes.ts`: client routes. Server rendering is enabled for direct visits to parameterized and unknown routes.

## See the interceptors

Start the app, open browser developer tools, select the Console, and visit `/policies` or a policy detail page. Each request logs its header and duration. In the Network tab, select `policies.json` to inspect its request headers. Server-rendered requests also log in the terminal running the app.

Errors are logged only when a request fails. To try this, use the browser Network tab to block `policies.json`, then reload or navigate to `/policies`. The console shows the error and the page displays an error message. Remove the block afterwards.
