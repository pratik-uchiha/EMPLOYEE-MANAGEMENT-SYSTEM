# MERN Employee Salary Management

A full-stack MERN application to manage employees, positions, attendance, work hours, salaries, and leave requests. It includes Admin and Employee portals, dashboards with insights, and printable reports.

## Tech Stack
- Frontend: React (Vite), TailwindCSS, Recharts, framer-motion, lucide-react
- Backend: Node.js, Express, Sequelize
- Database: MySQL
- Auth: Session-based (express-session)

## Features
- Admin Portal
  - Manage Employees and Positions
  - Manage Attendance and Salary Deductions
  - Employee Salaries and Reports (Salary, Attendance, Payslip)
  - Leave Management (view, approve/reject)
  - Performance Dashboard (KPIs, department performance, top punctual)
  - Insights Dashboard (salary distribution, attendance trend, most worked/most leaves by department)
  - Employee of the Month (based on work hours and least leaves for last completed month)
- Employee Portal
  - Dashboard (profile summary)
  - Apply for leave and view leave history
  - View personal salary data

## Project Structure
```
mern-employee-salary-management/
  Backend/
    config/               # DB config (Sequelize)
    controllers/          # Express controllers
    models/               # Sequelize models
    routes/               # Express routes
    db/                   # SQL dumps (translated + clean)
    index.js              # Express app entry
  Frontend/
    src/
      components/         # UI components
      layout/             # Layouts
      pages/              # Pages (Admin & Employee)
      config/Routes/      # App routes
    index.html
    package.json
  README.md
```

## Prerequisites
- Node.js 18+
- MySQL 8+

## Setup

### 1) Database
- Create database (or let SQL create tables):
  - Database name used by the app: `sg_employee`
- Import the translated SQL dump (includes schema + seed data):
```
"C:\\Program Files\\MySQL\\MySQL Server 8.0\\bin\\mysql.exe" -u root -p SG_EMPLOYEE -e "source c:/velocity/PROJECT/New folder/mern-employee-salary-management/Backend/db/db_penggajian3_translated.sql"
```
- The dump seeds:
  - Employees, Positions, Attendance (October/November)
  - Work hours per day for every employee (Oct–Nov 2025)
  - Leave applications (Oct–Nov 2025), Announcements, Salary Deductions

### 2) Backend
```
cd Backend
npm install
npm run dev
```
- Default server: http://localhost:5000
- Environment (optional, uses sensible defaults):
  - DB_NAME=sg_employee
  - DB_USER=root
  - DB_PASS=<your-password>
  - DB_HOST=localhost

### 3) Frontend
```
cd Frontend
npm install
npm run dev
```
- Default dev server: http://localhost:5173

## Login
- Admin and Employee accounts are seeded via SQL.
- Login pages:
  - Admin: /admin/login
  - Employee: /pegawai/login

## Key Endpoints (Backend)
- Auth/User
  - GET /me
- Employees/Positions/Attendance/Deductions
  - GET/POST/PATCH/DELETE /data_pegawai
  - GET/POST/PATCH/DELETE /data_jabatan
  - GET/POST/PATCH/DELETE /data_kehadiran
  - GET/POST/PATCH/DELETE /potongan_gaji
- Leaves
  - POST /leave (employee create)
  - GET /leave/mine (employee list)
  - GET /leave (admin list)
  - PATCH /leave/:id/approve
  - PATCH /leave/:id/reject
- Performance & Insights
  - GET /api/employee-of-month?month=
  - GET /api/performance/summary
  - GET /api/performance/top
  - GET /api/performance/work-hours/summary?month=
  - GET /api/performance/leaves-by-department?month=
  - GET /api/insights/salary-distribution
  - GET /api/insights/attendance-trend
- Announcements
  - GET /api/announcements?limit=

## Frontend Pages
- Admin
  - Dashboard (/admin/dashboard)
  - Master Data: Employees, Positions
  - Transactions: Attendance, Salary Deductions, Salaries
  - Reports: Salary, Attendance, Payslips
  - Performance (/admin/performance)
  - Insights (/admin/insights)
  - Settings: Change Password
- Employee
  - Dashboard (/pegawai/dashboard)
  - Salary Data (/pegawai/data-gaji)
  - Leave (/pegawai/leave)
  - Settings: Change Password

## Employee of the Month (EOM)
- Logic: for the last completed month (or latest month with data)
  - Rank by highest total work hours
  - Tie-breaker: least leave days
- Source: `employee_work_hours`

## Work Hours & Leaves Data
- Work hours generated for every employee for Oct–Nov 2025 (6–12 hours/day) with occasional leaves.
- Leaves seeded sparsely (Sick/Annual/Casual) in Oct–Nov 2025.
- Admin can continue adding daily work hours; dashboards auto-update.

## Troubleshooting
- SQL import errors:
  - Ensure MySQL 8+ and run from an elevated terminal if needed.
  - Our dump uses a temporary table calendar (no recursive CTE).
- Sequelize timestamp issues:
  - `leave_applications` uses `{ timestamps: false }` in the model to match SQL.
- Blank charts on Performance/Insights:
  - Ensure backend is running and logged in as Admin.
  - Verify data for the current month; pages query the current system month.
- CORS/Auth
  - Frontend fetches include `credentials: 'include'` for session cookies.

## Printing Reports
- Admin → Reports section includes Salary, Attendance, and Payslip pages suitable for print/export.

## Development Notes
- Code style: React + Tailwind components, minimal comments inline.
- Routing: React Router v6, guarded routes (`RequireAdmin`, `RequirePegawai`).
- UI text: English-only labels across the UI.

## License
This project is provided as-is for demonstration and internal use.
