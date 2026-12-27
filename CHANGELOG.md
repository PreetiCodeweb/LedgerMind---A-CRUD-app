# Changelog

## Unreleased

### Added

- Shared email validation for client create and edit, including the clients API.
- Ticket `scheduled_at` and an admin-only `/admin` dashboard for tomorrow and upcoming work.

### Changed

- Role switching reloads the current route so the session, navigation, and page permissions update immediately.
- Database connection status is no longer shown in the sidebar. `/api/health` still reports store status.

- Desk pages now load records in Server Components. Client Components handle interactivity.
- Audit routes are protected by `src/proxy.ts`.
- Cursor publishing files were removed.
- Documentation now describes the Next.js server/client split and the actual database and cache architecture.

### Added

- Render Free Blueprint for one Next.js web service and one PostgreSQL database.
- Production start that listens on `0.0.0.0` and `PORT`.
- Professional repository documentation for architecture, the assistant, schema, ML, API, security, setup, and deployment.
- `.env.example`, expanded `.gitignore`, GitHub issue templates, and a CI workflow.
- Screenshots of the running desk.
- MIT License.

### Notes

- The application source was published from the existing local project. The GitHub repository was empty before this publication.
