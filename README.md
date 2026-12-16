# TaskFlow – Smart Task Manager

## About the Project

TaskFlow is a full-stack task management application built using the MERN stack (MongoDB, Express.js, React.js, and Node.js).

It helps users organize tasks, track progress, set priorities, and manage due dates.

## Features

- Create new tasks
- Edit existing tasks
- Delete tasks
- Update task status
- Set task priorities (Low, Medium, High)
- Set task due dates
- Search tasks by title
- Filter tasks by status
- Filter tasks by priority
- Form validation and error handling
- Responsive user interface

## Technologies Used

**Frontend**
- React.js
- JavaScript
- CSS
- Vite

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

## Project Structure

```text
TaskFlow/
├── frontend/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   └── middleware/
├── screenshots/
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Rishikareddy30/TaskFlow-Smart-Task-Manager.git
cd TaskFlow
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
```

Start the backend:

```bash
node server.js
```

### 3. Frontend setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Testing

The following features have been manually tested:

- Task creation
- Task editing
- Task deletion
- Status updates
- Search functionality
- Status and priority filtering
- Due date creation and editing
- Form validation

## Screenshots
![Dashboard](screenshots/dashboard.png)

![Add Task](screenshots/add-task.png)

![Filters](screenshots/filters.png)

![Edit Task](screenshots/edit-task.png)
Screenshots will be added here.

### Code0 Activity Evidence

![Code0 Activity 1 - Backend ID Validation](screenshots/code0-activity-1.png)

![Code0 Activity 1 - PUT Test](screenshots/code0-put-test.png)

![Code0 Activity 1 - DELETE Test](screenshots/code0-delete-test.png)

![Code0 Activity 2 - Empty Title Validation](screenshots/code0-activity-2-validation-test.png)

![Code0 Activity 2 - Invalid Priority Validation](screenshots/code0-activity-2-invalid-priority.png)

![Code0 Activity 3 - Frontend Code Review](screenshots/code0-activity-3-review.png)

## AI Tool Usage

AI tools were used during development to support code review, debugging, and error-handling improvements. All suggestions were reviewed, and changes were independently tested before being accepted.

### Code0 Activities

**Activity 1: Backend Task ID Validation**
- Used Code0 to review backend task ID validation.
- Added MongoDB ObjectId validation to the update and delete controllers.
- Independent verification: Tested invalid task IDs using Thunder Client and confirmed HTTP 400 responses.

**Activity 2: Backend Error Handling**
- Used Code0 to review backend validation and error-handling practices.
- Improved error handling in all four task controller functions (`getTasks`, `createTask`, `updateTask`, and `deleteTask`).
- Added handling for Mongoose validation errors, cast errors, and unexpected server errors.
- Independent verification: Tested empty task titles and invalid priority values using Thunder Client. Both returned HTTP 400 with readable error messages.

**Activity 3: Frontend Code Review**
- Used Code0 to review frontend validation, API error handling, and task management in `frontend/src/App.jsx` and `frontend/src/app.css`.
- Code0 identified areas for improvement, including priority validation, mutation loading indicators, and feedback messages.
- This was a review-only activity; no files were modified.
- Independent verification: Manually tested frontend features, including task creation, editing, deletion, search, filters, and empty-title validation.
### Independent Verification

All implemented changes were manually reviewed and tested. Existing CRUD functionality was preserved and tested during development.
## Author

Developed as a MERN stack project for the Frigga Cloud Software Developer Intern assessment.

## Known Limitations

- The application currently does not include user authentication or individual user accounts.
- Tasks are stored in a shared MongoDB collection.
- The application requires a running backend server and an active MongoDB connection.
- The frontend has basic validation and error handling; more advanced loading indicators and success notifications could be added in future improvements.

## Future Improvements

- Add user registration and login.
- Add user-specific task management.
- Improve user feedback with success messages and loading indicators.
- Deploy the application for public access.