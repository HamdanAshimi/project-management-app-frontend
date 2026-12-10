# Project Management App

A modern, responsive project management application built with **React 19, Vite, and Tailwind CSS 4**. The application provides users with a workspace to create and manage projects, organize tasks, and monitor their progress through an interactive dashboard.

The project focuses on building a practical project management experience with user authentication, reusable components, responsive layouts, and API integration.

## Features

### Authentication and Account Management

- User registration and login.
- JWT-based authentication.
- Protected dashboard routes.
- Persistent authentication sessions.
- User account deactivation.
- Permanent account deletion.
- Automatic logout and session handling.

### Project Management

- Create new projects.
- View and select projects.
- Edit project details.
- Delete projects.
- Navigate between projects using a sidebar.
- View recent projects on the dashboard.

### Task Management

- Add tasks to projects.
- Delete tasks.
- Organize tasks within individual projects.
- Monitor completed and pending tasks.
- Track project completion progress.

### Dashboard

- Overview of total projects.
- Overview of total tasks.
- Pending and completed task statistics.
- Overall task completion percentage.
- Recent projects display.
- Visual project progress indicators.

### User Interface and Experience

- Responsive dashboard layout.
- Mobile-friendly sidebar navigation.
- Reusable UI components.
- Reusable modal component.
- Reusable loading component.
- Skeleton loading screens.
- Form validation.
- Error handling and retry functionality.
- Toast notifications.
- Custom 404 page.
- Responsive layouts for different screen sizes.

## Technologies Used

| Technology        | Purpose                             |
| ----------------- | ----------------------------------- |
| React 19          | Building the user interface         |
| Vite              | Frontend development and build tool |
| Tailwind CSS 4    | Styling and responsive design       |
| JavaScript (ES6+) | Application logic                   |
| React Router      | Routing and navigation              |
| Axios             | API communication                   |
| React Hot Toast   | Notifications                       |
| ESLint            | Code quality and linting            |
| Git and GitHub    | Version control                     |

## Project Structure

```text
frontend/
├── public/
│   └── logo.png
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── auth/
│   │   │   ├── hooks/
│   │   │   │   ├── useAuth.js
│   │   │   │   └── userInput.js
│   │   │   │
│   │   │   ├── util/
│   │   │   │   └── validation.js
│   │   │   │
│   │   │   ├── LoginForm.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── SignupForm.jsx
│   │   │
│   │   └── projects/
│   │       ├── NewProject.jsx
│   │       ├── NoProjectSelected.jsx
│   │       ├── ProjectsSidebar.jsx
│   │       └── SelectedProject.jsx
│   │
│   ├── context/
│   │   └── AuthContext.jsx
│   │
│   ├── layouts/
│   │   ├── DashboardHeader.jsx
│   │   └── DashboardLayout.jsx
│   │
│   ├── pages/
│   │   ├── AccountSettings.jsx
│   │   ├── Dashboard.jsx
│   │   ├── DashboardOverview.jsx
│   │   ├── Login.jsx
│   │   ├── NotFound.jsx
│   │   └── Signup.jsx
│   │
│   ├── services/
│   │   └── api.js
│   │
│   ├── tasks/
│   │   ├── NewTask.jsx
│   │   └── Tasks.jsx
│   │
│   ├── ui/
│   │   ├── Button.jsx
│   │   ├── Input.jsx
│   │   ├── Loading.jsx
│   │   └── Modal.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── package.json
└── README.md
```

## Getting Started

Follow these instructions to set up and run the frontend locally.

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/)
- npm (Node Package Manager)
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/HamdanAshimi/project-management-app.git
```

### 2. Navigate to the Frontend Directory

```bash
cd project-management-app/frontend
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

The frontend needs to communicate with the backend API.

Configure the API base URL in the frontend environment when the Axios service is set up to read `VITE_API_URL`.

Example:

```env
VITE_API_URL=http://localhost:5000/api
```

For production, use the URL of your deployed backend API.

### 5. Start the Development Server

```bash
npm run dev
```

The terminal will display the local development URL.

The default Vite address is usually:

```text
http://localhost:5173
```

Open the address in your browser to access the application.

## Available Scripts

Run these commands from the frontend directory.

| Command           | Description                            |
| ----------------- | -------------------------------------- |
| `npm run dev`     | Starts the development server.         |
| `npm run build`   | Builds the application for production. |
| `npm run preview` | Previews the production build locally. |
| `npm run lint`    | Checks the code using ESLint.          |

## Application Architecture

The application follows a component-based architecture to keep the code organized, reusable, and easier to maintain.

### Components

Contains reusable and feature-specific components, including authentication forms, project interfaces, and protected routes.

### Context

Contains shared application state, including authentication information managed through React Context.

### Layouts

Contains shared page layouts, including the dashboard header and dashboard layout.

### Pages

Contains the main application pages, including login, signup, dashboard, account settings, and the custom 404 page.

### Services

Contains API communication logic using Axios.

### Tasks

Contains task-related interface components.

### UI

Contains reusable interface elements such as buttons, inputs, loading indicators, and modals.

## API Integration

The frontend communicates with a backend API through Axios.

The API service handles HTTP requests, while authentication information is managed through the application's authentication context.

The backend is responsible for authentication, database operations, and application data.

Detailed backend installation instructions, environment variables, API endpoints, and database configuration will be documented in the main project README.

## Deployment

The frontend is intended for deployment using [Vercel](https://vercel.com/).

Recommended deployment settings:

| Configuration    | Value           |
| ---------------- | --------------- |
| Framework        | Vite            |
| Root Directory   | `frontend`      |
| Build Command    | `npm run build` |
| Output Directory | `dist`          |

The production frontend must be configured to communicate with the deployed backend API.

## Future Improvements

Potential improvements include:

- Project search and filtering.
- Task status management.
- Task deadlines and priority levels.
- Project collaboration.
- Team member invitations.
- User profile editing.
- Password change functionality.
- Notifications and activity history.
- Project reports and analytics.

## Contributing

Suggestions, feedback, and contributions are welcome.

To contribute:

1. Fork the repository.
2. Create a new feature branch.
3. Make your changes.
4. Commit your changes.
5. Submit a pull request.

## License

This project is currently developed as a personal development and portfolio project.

A formal open-source license may be added in the future.
