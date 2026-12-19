# Project

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.3.1.

## Learning Portal

The portal demonstrates standalone components, query parameters, nested routing,
route guards, and a route resolver:

- `src/app/components/` contains the home, courses, course list, course detail,
  login, dashboard, profile, and progress components.
- `/courses` shows all courses. Category links update the `category` query
  parameter and filter the list.
- `/courses/:id` is a child route of `/courses`. The resolver in
  `src/app/resolvers/course.resolver.ts` loads the course before its detail page
  appears; an unknown ID shows a not-found message.
- `/dashboard` is protected by a route guard. Log in using a DummyJSON user
  account, such as `emilys` / `emilyspass`. Logout returns to the home page.
- The dashboard redirects to its nested `/dashboard/profile` page, which shows
  the sample profile from the reference. `/dashboard/progress` is a placeholder;
  neither page loads real user data.

Authentication uses the DummyJSON demo API and stores the access token in browser
local storage. This demonstration is not suitable for production security.
Server-side rendering handles direct requests to dynamic course URLs.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
