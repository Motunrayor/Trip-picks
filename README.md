# Trip Picks

Trip Picks is a full-stack travel planning app for browsing recommended Lagos activities, saving favorites, and creating or editing simple day plans.

## Screenshot

![Trip Picks activity list](frontend/src/assets/trip-picks.png)

## Stack

- Frontend: React, TypeScript, Vite, React Router, Context API, Axios, Tailwind CSS
- Backend: Node.js, Express, TypeScript, PostgreSQL, Prisma ORM, Zod

## Project Structure

```txt
trip-picks/
  backend/
    src/
      controllers/
      middleware/
      routes/
      services/
      utils/
      validations/
  frontend/
    src/
      api/
      components/
        shared/
          Button.tsx
          Feedback.tsx
          Modal.tsx
          Pagination.tsx
          PlanForm.tsx
          TextArea.tsx
          TextInput.tsx
      context/
      hooks/
      layouts/
      pages/
      routes/
      types/
      utils/
  README.md
```

## Setup

Install dependencies from the repository root:

```bash
npm install
```

Create environment files:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

Update `backend/.env` with your PostgreSQL connection string.

## PostgreSQL

Create a local database named `trip_picks`, or adjust `DATABASE_URL` to point at the database you want to use:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/trip_picks?schema=public"
PORT=4000
FRONTEND_URL=http://localhost:5173
```

Run migrations and seed the Lagos activity data:

```bash
npm run migrate
npm run seed
```

PostgreSQL must be running before migrations can connect. With the example `DATABASE_URL`, the app expects a database named `trip_picks` on `localhost:5432`.

## Run The App

Start both apps from the root:

```bash
npm run dev
```

Or run each side separately:

```bash
npm run dev --workspace backend
npm run dev --workspace frontend
```

The frontend runs on `http://localhost:5173` by default. The backend runs on `http://localhost:4000`.

## Build

```bash
npm run build
```

Type-check both workspaces:

```bash
npm run lint
```

Run the focused test suite:

```bash
npm run test
```

## API

All successful API responses use:

```json
{
  "success": true,
  "data": {}
}
```

Validation errors use:

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "field": "name",
      "message": "Name is required"
    }
  ]
}
```

### `GET /activities`

Returns activities ordered by rating, then title.

Optional query params:

- `q`: searches title, category, area, and tags
- `category`: filters by category
- `area`: filters by area

Example:

```txt
GET /activities?q=art&category=Culture&area=Lekki
```

### `GET /activities/:id`

Returns one activity. Responds with `404` if it does not exist.

### `POST /plans`

Creates a plan and connects it to existing activities.

```json
{
  "name": "Saturday in Lagos",
  "date": "2026-06-20",
  "activityIds": ["act_001", "act_003"],
  "notes": "Keep the evening flexible."
}
```

### `GET /plans/:id`

Returns one plan with its selected activities.

### `PATCH /plans/:id`

Updates any of:

- `name`
- `date`
- `notes`
- `activityIds`

## Assumptions

- Plan dates are stored as PostgreSQL timestamps and entered from the UI as `YYYY-MM-DD`.
- Saved activities live in frontend Context and are persisted to `localStorage`.
- The create-plan flow uses saved activities, while the edit flow allows choosing from all seeded activities.
- Activity images use remote venue-specific or public image URLs to keep the assessment lightweight.

## Tradeoffs

- There is no authentication; plans are global records.
- Search is intentionally simple and database-backed. Tags are seeded lowercase so tag search normalizes the query to lowercase.
- I used Context API instead of Redux because the application state is relatively small and Redux would add unnecessary complexity.
- I used `useState`/`useEffect` instead of React Query because the app has a limited number of API calls and the assessment is timeboxed.
- Saved activities are managed on the frontend and persisted in `localStorage` because there is no authentication system.
- I prioritized the core product flow over advanced features like drag-and-drop planning.
- Delete functionality was intentionally omitted because it was not part of the requirements.


## Improvements

- Broaden backend tests into integration coverage for API validation and plan updates.
- Add frontend component tests for saved activity state and plan form validation.
- Move pagination to the API if the activity catalog grows substantially.
- Add generated OpenAPI docs for the Express API.
