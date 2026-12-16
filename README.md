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
git clone YOUR_GITHUB_REPOSITORY_URL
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

## AI Tool Usage

AI assistance was used during development for selected coding and debugging activities. Code suggestions were reviewed and tested independently before being incorporated.

## Author

Developed as a MERN stack project for the Frigga Cloud Software Developer Intern assessment.
