# St Paul's University Integrated Academic Workflow

## Folder layout
- `FRONTEND/` contains the student pages supplied and the staff approval queue.
- `BACKEND/` contains the Express API, SQLite database, authentication and approval workflow.

## Important workflow
Student submission -> System Administrator -> HOD -> Dean -> Registrar -> final decision.
A HOD cannot act on a request until the administrator has approved and forwarded it.
The same stage check is enforced by the backend, not just the page.

## Setup (Windows PowerShell)
1. Install Node.js (LTS).
2. Open PowerShell in `SPU-INTEGRATED-SYSTEM\BACKEND`.
3. Run:
   `npm install`
4. Create the first administrator:
   `npm run setup`
5. Start the server:
   `npm start`
6. Open:
   `http://localhost:5000/login.html`

Initial administrator:
- Email: `admin@spu.ac.ke`
- Password: `ChangeMe@SPU2026`

Change this password immediately after the first login. Keep the backend folder private.

## API notes
- `POST /api/auth/login` authenticates student or staff accounts.
- `POST /api/requests` accepts student requests only.
- `GET /api/requests` returns the signed-in student's requests, all requests for admin, or only the current stage queue for HOD/Dean/Registrar.
- `POST /api/requests/:id/decision` enforces the approval order.
- `GET /api/notifications` returns notifications for the signed-in role/student.
- `POST /api/students` and `POST /api/users` are administrator-only account creation endpoints.

## Student account provisioning
This frontend ZIP did not include an administrator student-registration screen. An administrator account can provision student accounts through `POST /api/students` using an authenticated admin token and JSON fields:
`full_name`, `email`, `registration_number`, `password`, `programme`, `department`.
Passwords must be at least 9 characters.

## Notes
- The SQLite database is created automatically in `BACKEND/database/spu_workflow.db`.
- This is a fresh database; it does not automatically import records from your previous backend.
- Do not delete the old backend until you have tested login, student request submission, admin review, HOD, Dean and Registrar decisions using test accounts.
- The supplied frontend has student pages. The staff approval queue is available at `/staff-queue.html`; the existing login page's staff redirect may need to be adjusted to open that page after successful staff login.
- Curriculum review, Reports and Audit Trail navigation entries have been removed from the supplied pages.
