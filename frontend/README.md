# Auth Console — React frontend

A JavaScript-only developer console for the existing Express + Sequelize + Neon backend. Includes React Compiler, Vite, Tailwind CSS 4, React Router, Axios and Lucide icons. The interface uses a custom violet accent and light, dark and system themes. No mock data or TypeScript is included.

## Start locally

Use Node.js 20.19+ or 22.12+ (Node.js 24 is fine).

```bash
cd frontend
npm ci
cp .env.example .env
npm run dev
```

Open http://localhost:5173. Keep your backend running on http://localhost:3000. If your server uses a different URL, edit `VITE_API_URL` in `.env` and restart Vite.

On your Express server, allow the exact frontend origin (typically `CLIENT_ORIGIN=http://localhost:5173`) with credentialed CORS, and ensure cookie-parser is enabled. Do not mix localhost and 127.0.0.1. In production set the actual frontend origin, configure HTTPS and the cookie attributes for your deployment; verify CSRF protection on cookie-authenticated mutations and all authorization checks on the backend before deployment. No access token is stored in localStorage. A successful login is followed by a request to `/developer/me` to verify the cookie.

## Implemented endpoints

| Method | Path | Body |
|---|---|---|
| POST | /developer/register | username, gmail, password, phone (optional) |
| POST | /developer/login | gmail, password |
| POST | /developer/logout | — |
| GET | /developer/me | — |
| DELETE | /developer/delete | — |
| POST | /project/create | name, description (optional) |
| GET | /project/all | — |
| GET | /project/:projectId | — |
| PUT | /project/update/:projectId | name, description |
| DELETE | /project/delete/:projectId | — |
| GET | /role/projects/:projectId | — |
| POST | /role/projects/:projectId | name, description, isDefault |
| GET | /user/projects/:projectId | — |
| POST | /user/projects/:projectId | username, email, password, roleId, phone (optional) |

User roles are fetched from the selected project and the UUID is sent (not the label). Search, filtering, user pagination and counts operate on the fetched list, not server-side pagination.

User update/delete, status changes, role update/delete, sessions, API keys and authentication settings are intentionally absent because no endpoints were supplied. Account information is read-only apart from logout and account deletion.

## Response format

No original backend source was available, only the endpoint and field descriptions. The adapter in `src/api/contracts.js` accepts raw entities/lists, `{data:...}`, named wrappers such as `{developer:...}` and `{data:{projects:[...]}}`, and Sequelize-style list `rows`. Unexpected shapes show an explicit error rather than pretending the result is empty. If your controllers return a different shape, update only this adapter. The API clients in `src/api/` contain the exact supplied paths.

The response adapter tests passed. A production-build browser smoke test against a temporary local mock API passed for registration, cookie login, project creation/edit/deletion, role and user creation with the selected role UUID, refresh, theme persistence, mobile navigation, logout and account deletion. The mock API is not shipped. The real backend must still be tested by you.

## Validation and deployment

```bash
npm test
npm run build
npm run preview
```

Deploy the generated `dist/` folder. Configure your hosting provider to rewrite frontend routes to `index.html` for React Router (do not rewrite actual API requests). VITE_API_URL is injected at build time. The backend is not included. The ZIP intentionally excludes node_modules and the generated dist directory.

## Main source folders

- `api/`: axios client, input/output adapters and route services
- `components/`: reusable UI, common UI and feedback components
- `context/`: authentication, theme and notifications
- `layouts/`: developer console and project navigation
- `pages/`: login/register, projects, overview, users, roles, settings
- `utils/`: resource loading, date formatting and initials

All barrel imports explicitly resolve to their local index.jsx files. Theme settings persist per browser. For a real integration test, start your existing backend, register/login, create a project, create a role, then create a user. Try the same flow after refreshing and signing out.
