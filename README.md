
# Student Management System

A Full Stack Student Management Application built using HTML, CSS, JavaScript, Node.js, Express.js, MySQL, Docker and Nginx.

## Project Structure

student-management/
- frontend/
  - index.html
  - style.css
  - app.js
  - nginx.conf
  - Dockerfile
- backend/
  - server.js
  - package.json
  - package-lock.json
  - Dockerfile
  - test/
- README.md

## Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript
- Nginx

### Backend
- Node.js
- Express.js
- MySQL
- Jest
- Supertest

### DevOps
- Docker
- Docker Compose
- GitHub Actions
- Docker Hub
- AWS EC2

## Application Features

- Add new students
- View student records
- Delete student records
- REST API integration
- MySQL database connectivity
- Backend health check

## Backend API Endpoints

| Method | Endpoint | Description |
| GET | /health | Health check |
| GET | /api/students | Get all students |
| POST | /api/students | Add student |
| DELETE | /api/students/:id | Delete student |

## Backend Installation

Go to backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Run tests:

```bash
npm test
```

Start backend:

```bash
npm start
```

## Docker Build

Frontend:

```bash
docker build -t student-frontend ./frontend
```

Backend:

```bash
docker build -t student-backend ./backend
```

## Project Goal

To build and deploy a complete Student Management System using DevOps practices and CI/CD automation.
