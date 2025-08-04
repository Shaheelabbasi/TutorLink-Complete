 TutorLink - Full Stack Application

This is a monorepo for the TutorLink project, consisting of a React frontend and a Node.js (Express/NestJS) backend connected to MongoDB. The entire application is Dockerized and managed via Docker Compose.


Run the Application
docker compose up -d --build

This will:

Build and run the backend on port 11000

Build and run the frontend on port 5173

Start MongoDB on port 27017

ENV file for backend:
MONGO_URL=mongodb://mongo:27017/tutorlink
PORT=11000

Ensure Docker and Docker Compose are installed.

If a port is already in use, you can change it in docker-compose.yml.

