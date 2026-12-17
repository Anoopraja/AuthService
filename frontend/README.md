# Authservice frontend (core)

    npm install
    cp .env.example .env
    npm run dev      # also: npm test, npm run build

Set VITE_API_MODE=live to use your backend (anything else is mock mode).

## Backend contract (proposed, cookie session, 401 when signed out)
- POST /auth/login {email,password}; GET /auth/me; POST /auth/logout
- GET, POST /projects {name}
- GET /projects/:id/users?q&page -> {items,total}, 10 per page; POST {email}
- PATCH {role|banned}, DELETE /projects/:id/users/:userId
- GET /projects/:id/roles -> {roles:[{id,name,permissions}],permissions:[string]}
- POST roles {name}, PATCH roles/:roleId {permissions}, DELETE roles/:roleId
- POST permissions {name}

The backend must handle CORS with credentials, CSRF protection and authorization.

## Implemented
Sign-in, route guards, sign out, projects (list, create), users (search, pagination, create, role, ban, delete), roles, permission matrix, theme toggle, mock mode.

## Needs backend
All real authentication, persistence and authorization.

## Added endpoints
- POST /auth/register, POST /auth/forgot
- GET, POST /projects/:id/keys; PATCH (rotate), DELETE keys/:keyId. Return the full secret only on create or rotate.
- GET, DELETE /projects/:id/sessions; DELETE sessions/:sessionId
