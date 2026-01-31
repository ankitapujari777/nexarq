# Task Manager API

## Project Overview

The **Task Manager API** is a RESTful API built using **Cloudflare Workers**. It allows users to manage tasks with basic CRUD operations (Create, Read, Update, Delete). The tasks are stored in a **D1 database** and user-related session data is cached in **KV Store**. Optionally, the API integrates **Workers AI** to auto-tag tasks or summarize task descriptions.

### Key Features:
- **CRUD Operations**: Create, read, update, and delete tasks.
- **D1 Database**: Relational data storage for tasks.
- **KV Store**: Fast session data management.
- **Workers AI**: Auto-tagging and summarization of tasks (optional).
- **Edge Performance**: Low-latency, globally distributed API using Cloudflare Workers.

---

## Project Setup

### Prerequisites:
Before starting, make sure you have the following tools installed:
1. **Node.js** (v16 or higher)
2. **Wrangler CLI** (Cloudflare's tool for managing Workers)

### Clone the Repository:
To get started, clone the repository and navigate to the project folder:
```bash
git clone <repo-url>
cd task-manager
Install Dependencies:
Run the following command to install necessary dependencies:

npm install
Environment Setup
Cloudflare Wrangler Setup:
Install Wrangler CLI globally:

npm install -g wrangler
Authenticate with Cloudflare using your account credentials:

wrangler login
D1 Database Setup:
Create a D1 database in the Cloudflare dashboard and note the database ID.

Bind the D1 database to your Worker by adding the following in wrangler.toml:

[[d1_databases]]
binding = "DB"
database_name = "tasks_db"
database_id = "<your-database-id>"
Running Locally
To run the Task Manager API locally, use the following command:

wrangler dev
This will start the local server at:

http://localhost:8787
You can now access the API endpoints locally and test the application in your browser or through API testing tools like Postman or Thunder Client.

API Endpoints
1. GET /tasks
Fetch all tasks from the database.

Response:

200 OK: Returns a list of all tasks in the database.

[
  {
    "id": 1,
    "title": "Task 1",
    "description": "Description of task 1",
    "created_at": "2026-01-30T12:00:00"
  }
]

2. POST /tasks
Create a new task.

Request Body:

{
  "title": "New Task",
  "description": "Description of the new task"
}
Response:

201 Created: Confirms the task was created.

{
  "message": "Task created"
}

3. PUT /tasks/:id
Update an existing task by ID.

Request Body:

{
  "title": "Updated Task Title",
  "description": "Updated description"
}
Response:

200 OK: Confirms the task was updated.

{
  "message": "Task updated"
}

4. DELETE /tasks/:id
Delete a task by ID.

Response:

200 OK: Confirms the task was deleted.

{
  "message": "Task deleted"
}


D1 Database Schema
The tasks table is stored in Cloudflare D1 with the following schema:

CREATE TABLE tasks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT,
  description TEXT,
  created_at TEXT
);

Deploying to Cloudflare
Once you've confirmed everything is working locally, deploy the API to Cloudflare using the following command:

wrangler deploy
After deployment, the API will be accessible at:

https://<your-worker-name>.workers.dev


#Technologies Used
Cloudflare Workers: A serverless platform that runs the backend API logic.

D1 Database: Cloudflare's distributed relational database to store task data.

KV Store: Fast in-memory data store for session data (if used).

Workers AI: (Optional) For AI features like task auto-tagging and summarization.

Node.js / TypeScript: Backend logic written in TypeScript for type-safety and clarity.


Future Improvements
Authentication & Authorization: Implement user authentication (e.g., JWT or OAuth).

Pagination: Add pagination to the GET /tasks endpoint for large data sets.

Rate Limiting: Implement basic rate-limiting or API security to protect from abuse.

Advanced AI Features: Enhance Workers AI to categorize tasks or perform sentiment analysis.



Conclusion
This project leverages Cloudflare Workers and D1 Database to build a fast and scalable task manager API. The API is globally distributed, providing low-latency access to users worldwide while being cost-effective. The application demonstrates how modern cloud technologies can be used to quickly deploy a powerful API at the edge.


