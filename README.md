# Hotel Booking Angular Basic System

## How to run the application

1. Make sure Node.js and Angular CLI are installed
2. Open command prompt in the project folder
3. Install dependencies:
4. Start the Angular development server:
5. Open browser and go to: [http://localhost:4200](http://localhost:4200)

## Design Decisions

- Used **Standalone Components** (Angular 17+) instead of NgModule to simplify project structure
- Used **Bootstrap** for responsive design and styling
- Created separate components:
- `RoomListComponent` → displays all rooms
- `RoomCardComponent` → individual room card
- `BookingModalComponent` → modal for booking
- Used **Reactive Forms** for the booking form
- Used **RoomService** with RxJS `of()` for mock API data

## Assumptions

- Room data is mocked and stored in local service
- Booking updates availability only in local state (no real backend)
- Only basic form validation is included (required fields)

-----

# HotelBooking

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.0.3.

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

