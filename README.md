# StudyMate – Smart Study Planner

## About the Project

StudyMate is a smart study planner application developed using the MERN stack (MongoDB, Express.js, React.js, and Node.js).

It helps students organize their study activities through a simple and attractive dashboard. Users can add, view, update, delete, search, filter, and sort study tasks while tracking their learning progress.

## Features

- Add new study tasks.
- View all study tasks.
- Edit existing study tasks.
- Delete study tasks.
- Mark tasks as Completed or Pending.
- Search tasks by title or subject.
- Filter tasks by status.
- Sort tasks by due date.
- View total task count.
- View pending task count.
- View completed task count.
- Track study progress using a progress bar.
- Display task details including title, subject, due date, and status.
- Store study task information in MongoDB.
- Validate required task form inputs.
- Responsive and user-friendly dashboard.

## Technologies Used

- Frontend: React.js, HTML, CSS, JavaScript, Axios, Vite
- Backend: Node.js, Express.js
- Database: MongoDB Atlas, Mongoose
- Tools: VS Code, Git, GitHub, Code0

## Installation and Setup

### Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd StudyMate
```

### Backend

```bash
cd server
npm install
```

Create a `.env` file inside the server folder and add your MongoDB connection string:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

### Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL displayed in the terminal.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | View all study tasks |
| POST | `/api/tasks` | Add a new study task |
| PUT | `/api/tasks/:id` | Update task details or status |
| DELETE | `/api/tasks/:id` | Delete a study task |

## Application Architecture

StudyMate uses the MERN stack architecture.

**Frontend:** React.js displays the study dashboard, task form, task list, search, filters, and progress information.

**Backend:** Node.js and Express.js handle API requests and study task operations.

**Database:** MongoDB stores study task information.

**API Communication:** Axios connects the frontend with the backend.

### Data Flow

User → React Frontend → Axios → Express Backend → Mongoose → MongoDB

## Application Screenshots

### Dashboard

StudyMate Dashboard!![alt text](client/src/Screenshots/Dashboard.png)

### Add Study Task

Add Study Task Form![alt text](<client/src/Screenshots/Add Study Task.png>)

### Study Progress

Study Progress Tracking![alt text](<client/src/Screenshots/Study Progess.png>)

### My Study Tasks

Study Task List![alt text](<client/src/Screenshots/My Study Task.png>)

### Search and Filter

Search and Filter Study Tasks![alt text](<client/src/Screenshots/Search &Filters.png>)


## Testing

The StudyMate application is manually tested to verify its main features and functionality.

### Test Cases Performed

- Add a new study task.
- View all study tasks.
- Edit existing study task details.
- Delete study tasks.
- Mark tasks as Completed.
- Mark tasks as Pending.
- Search tasks by title.
- Search tasks by subject.
- Filter tasks by status.
- Sort tasks by due date.
- Verify total, pending, and completed task counts.
- Verify study progress percentage.
- Validate required task form inputs.
- Refresh the application and verify saved study tasks.

### Testing Result

Update this section after executing and verifying all test cases.

## AI-Assisted Development and Testing

Code0 was used as an AI-assisted development tool during the development of StudyMate.

### Activities Performed

**Component Development:** Used Code0 to review the TaskForm.jsx component, including React Hooks, form validation, adding tasks, editing tasks, and cancel functionality.

**Code Review:** Used Code0 to review React components and identify possible improvements in code readability and maintainability.

**API Development:** Document the actual Code0 assistance used to review Express.js task API routes and CRUD operations.

**Database Integration:** Document the actual Code0 assistance used to understand or review MongoDB schema and database connectivity.

**Testing and Debugging:** Document the actual Code0 assistance used to identify issues and prepare test cases for study task operations.

### Independent Verification

Code0 suggestions were reviewed before implementation. The relevant changes were independently verified by running the application and testing the corresponding functionality.

## Live Application

Live Demo: https://study-mate-mern-stack-project.vercel.app/

GitHub Repository: https://github.com/pravalikauggidi/StudyMate-MERN-Stack-Project.git

Backend API: https://studymate-mern-stack-project.onrender.com

## Deployment

Frontend: Vercel

Backend: Render 

Database: MongoDB Atlas

## Live Testing

After deployment, test the major application features, including:

- Add study task.
- View study tasks.
- Edit task details.
- Delete study tasks.
- Search study tasks.
- Filter tasks by status.
- Verify dashboard statistics.
- Verify study progress tracking.

**Testing Status:** Update this section after completing live testing.

## Author

Pravalika

GitHub:https://github.com/pravalikauggidi 