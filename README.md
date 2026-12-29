# FlowDesk

FlowDesk is a responsive frontend project management application
built with React, Redux Toolkit, SCSS and Tailwind CSS.

It helps teams organize projects, manage tasks and monitor
their work through a centralized dashboard.

## Tech Stack

- React
- Vite
- Redux Toolkit
- React Router
- SCSS (Sass)
- Tailwind CSS
- JavaScript (ES6+)
- LocalStorage
- JSON

## Features

### Landing Page

- Responsive navigation bar
- Hero section
- Company logo strip
- Features section
- How it works section
- Interactive testimonial slider
- FAQ accordion
- Footer navigation
- Smooth scrolling
- Reduced motion support

### Pricing Page

- Monthly and yearly billing toggle
- 20% yearly discount
- Starter, Team and Business plans
- Feature comparison table

### Authentication

- Demo login functionality
- Email and password validation
- Password visibility toggle
- Remember me functionality
- Protected routes
- Logout functionality
- Session persistence

### Dashboard

- Dynamic task statistics
- Total tasks
- Tasks due this week
- Completed tasks
- Overdue tasks
- User-specific task list
- Task completion and reopening
- Activity feed
- Persistent task updates
- Sidebar navigation

## Project Structure

```text
flowdesk/
├── public/
│   └── data/
│       ├── users.json
│       ├── projects.json
│       ├── tasks.json
│       └── activity.json
├── src/
│   ├── app/
│   │   ├── store.js
│   │   └── persistMiddleware.js
│   ├── assets/
│   │   ├── icons/
│   │   ├── illustrations/
│   │   └── logo/
│   ├── components/
│   ├── features/
│   │   ├── auth/
│   │   ├── ui/
│   │   └── workspace/
│   ├── layouts/
│   ├── pages/
│   ├── styles/
│   │   ├── abstracts/
│   │   ├── base/
│   │   └── components/
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Getting Started

### Prerequisites

Install the following software before running the project.

- Node.js 24 LTS
- npm
- Git

Verify the installation.

```bash
node --version
npm --version
git --version
```

### 1. Clone the Repository

```bash
git clone https://github.com/anasubaid-art/flowdesk.git
```

### 2. Navigate to the Project

```bash
cd flowdesk
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in the terminal.

```text
http://localhost:5173/
```

## Demo Login Credentials

Navigate to the login page.

```text
http://localhost:5173/login
```

| Field | Value |
|-------|-------|
| Email | admin@flowdesk.com |
| Password | Flowdesk123 |

Successful login redirects the user to the dashboard.

This project uses frontend-only mock authentication for
demonstration purposes. It is not suitable for production
authentication.

## Available Scripts

| Command | Description |
|---------|-------------|
| npm install | Install project dependencies |
| npm run dev | Start the development server |
| npm run build | Generate the production build |
| npm run preview | Preview the production build |
| npm run lint | Check code quality with ESLint |

## Application Routes

| Route | Page |
|-------|------|
| / | Home |
| /#features | Features |
| /#how-it-works | How it works |
| /#faq | FAQ |
| /pricing | Pricing |
| /login | Sign in |
| /signup | Sign up |
| /app/dashboard | Dashboard |
| /app/board | Board |
| /app/projects | Projects |
| /app/inbox | Inbox |
| /app/settings | Settings |

Application routes under `/app` require authentication.

## State Management

Redux Toolkit manages the global application state.

| Slice | Responsibility |
|-------|----------------|
| authSlice | Authentication and logged-in user |
| uiSlice | UI and theme state |
| workspaceSlice | Users, projects, tasks and activities |

## Data Management

Initial application data is loaded from static JSON files
using the Fetch API.

| File | Purpose |
|------|---------|
| users.json | Team members |
| projects.json | Project information |
| tasks.json | Task information |
| activity.json | Initial activity records |

Redux Toolkit manages the loaded data and updates the
dashboard when task states change.

## Local Storage

The application uses browser storage to preserve user
sessions and workspace changes.

| Storage Key | Purpose |
|-------------|---------|
| flowdesk-auth | Logged-in user session |
| flowdesk-email | Remembered email address |
| flowdesk-workspace | Updated tasks and activities |

When Remember me is disabled, authentication data is stored
in sessionStorage.

Workspace changes are stored locally in the browser.
No separate backend server or database is required.

## Application Workflow

1. The user visits the landing page.
2. The user opens the sign-in page.
3. Login credentials are validated.
4. Successful authentication redirects to the dashboard.
5. Workspace data is loaded from JSON files.
6. Dashboard statistics are calculated from task data.
7. The user can complete or reopen assigned tasks.
8. Task changes update the activity feed and statistics.
9. Updated workspace data is saved in localStorage.
10. The user can log out and return to the login page.

## Manual Testing

The following checks can be performed during development.

- Verify navigation and section scrolling.
- Check monthly and yearly pricing calculations.
- Verify login validation and logout.
- Check protected routes.
- Complete and reopen tasks.
- Refresh the dashboard to verify data persistence.
- Check responsive layouts on different screen sizes.
- Verify keyboard navigation and reduced motion behavior.

## Production Build

Generate an optimized production build.

```bash
npm run build
```

The production files will be generated inside the `dist`
directory.

Preview the production build locally.

```bash
npm run preview
```

## Development Status

This project is currently under development.

### Implemented

- Landing page
- Pricing page
- Demo authentication
- Protected routing
- Dashboard statistics
- My tasks
- Activity feed
- Local storage persistence

### Upcoming Features

- Sign-up workflow
- Project management
- Kanban board
- Drag-and-drop functionality
- Task creation and editing
- Project progress tracking
- Weekly task completion chart
- Global search
- Notifications
- Settings page
- Complete dark mode integration

## Author

Anas Ubaid

Frontend Developer

## Project Purpose

FlowDesk is a frontend training project developed to
practice component-based architecture, responsive design,
state management and modern frontend development workflows.