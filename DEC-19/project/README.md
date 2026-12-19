# IT Helpdesk Portal

An Angular learning project demonstrating child routing, guards, a resolver, an HTTP interceptor and browser storage.

## Run

```powershell
npm start
```

Open `http://localhost:4200`. To run tests and build:

```powershell
npm test -- --watch=false
npm run build
```

## Demo login

Use the Demo Admin or Demo User buttons, or the hardcoded credentials `admin` / `admin123` and `user` / `user123`. Dashboard routes require a demo session; the Admin route also requires the admin role.

**This is a simulation, not secure authentication or authorization.** Credentials and roles are stored or checked in the browser and can be changed by the user. Real applications must authenticate and authorize every protected operation on a backend.

## Tickets and routes

- `/dashboard/tickets` lists six sample tickets and supports filtering by priority.
- `/dashboard/tickets/:id` resolves a ticket before displaying it. Its status can be changed locally.
- `/dashboard/summary` displays counts calculated from the same tickets.
- Invalid ticket IDs return to the ticket list.

Tickets and the simulated session are stored in browser localStorage under `helpdesk-tickets` and `helpdesk-session`. They are specific to the browser and are not shared across devices. To restore the sample tickets, remove `helpdesk-tickets` from the browser's localStorage and reload.

The app renders in the browser because its session exists only there. The services also avoid accessing localStorage on the server. The HTTP error interceptor is registered for future HTTP calls; demo authentication and tickets do not make network requests.

Code is organized under `src/app/components`, `guards`, `interceptors`, `models`, `resolvers`, and `services`.
