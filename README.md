# Docker Compose Full-Stack Application

A full-stack web application containerized with Docker and orchestrated using Docker Compose. The project demonstrates how to build, connect, and deploy multiple application services in a containerized environment.

## Project Overview

This project consists of three main services:

- **Frontend:** React application built with Vite and served using Apache HTTP Server (`httpd`).
- **Backend:** Node.js application providing the API.
- **Database:** MongoDB 7 for persistent data storage.

Docker Compose is used to manage the services, configure networking, inject environment variables, and persist database data.

## Architecture

```text
                 Users / Browser
                        |
                        |
                 Port 8080
                        |
                        v
              +------------------+
              |     Frontend     |
              | React + Vite     |
              | Apache (httpd)   |
              +------------------+
                        |
                        | HTTP API requests
                        v
                 Port 5000
              +------------------+
              |     Backend      |
              |     Node.js      |
              +------------------+
                        |
                        | MongoDB connection
                        v
                 Port 27017
              +------------------+
              |     MongoDB      |
              |    Database      |
              +------------------+
                        |
                        v
                   mongo_data
                  (Volume)
```

## Technologies Used

| Technology | Purpose |
|---|---|
| React | Frontend development |
| Vite | Frontend build tooling |
| Node.js | Backend runtime |
| MongoDB | Database |
| Mongoose | MongoDB object modeling |
| Docker | Application containerization |
| Docker Compose | Multi-container orchestration |
| Apache HTTP Server | Serving the frontend |
| AWS EC2 | Cloud deployment |
| Ubuntu | Server operating system |
| Git & GitHub | Version control |

## Project Structure

```text
docker-compose-fullstack-app/
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── Dockerfile
│   └── package.json
│
├── backend/
│   ├── index.js
│   ├── config/
│   ├── models/
│   ├── routes/
│   ├── Dockerfile
│   └── package.json
│
├── docker-compose.yml
├── .env
├── .env.example
├── .gitignore
├── README.md
└── screenshots/
```

*Note: Update this tree if your final repository has a different folder structure.*

## Docker Configuration

### 1. Frontend Dockerfile

The frontend uses a multi-stage Docker build.

The first stage uses Node.js to install dependencies and build the React application. The second stage uses Apache HTTP Server to serve the generated production files.

```dockerfile
FROM node:22-alpine AS builder

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

ARG VITE_API_URL
ENV VITE_API_URL=$VITE_API_URL

RUN npm run build

FROM httpd:2.4

COPY --from=builder /app/dist/ /usr/local/apache2/htdocs/

EXPOSE 80
```

### 2. Backend Dockerfile

The backend runs inside a Node.js container.

```dockerfile
FROM node:20-alpine

WORKDIR /api

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 5000

CMD ["npm", "start"]
```

### 3. Docker Compose

Docker Compose defines and manages the three services:

- `web`
- `api`
- `mongo`

It also configures service dependencies, port mappings, environment variables, and persistent storage.

The MongoDB named volume ensures database data is retained when containers are stopped or recreated.

## Environment Variables

Create a `.env` file in the project root.

```env
MONGO_ROOT_USERNAME=admin
MONGO_ROOT_PASSWORD=your_secure_password
```

The backend uses a MongoDB connection string similar to:

```text
mongodb://${MONGO_ROOT_USERNAME}:${MONGO_ROOT_PASSWORD}@mongo:27017/fullstackdb?authSource=admin
```

**Important:**
- Never commit your actual `.env` file to GitHub.
- Keep `.env` in `.gitignore`.
- Use `.env.example` to document the required variables without exposing credentials.

## Running the Project Locally

### Prerequisites

- Docker Desktop or Docker Engine
- Docker Compose plugin
- Git

### Step 1: Clone the repository

```bash
git clone https://github.com/theHrDev/docker-compose-fullstack-app.git
```

### Step 2: Navigate into the project

```bash
cd docker-compose-fullstack-app
```

### Step 3: Configure environment variables

Create your `.env` file using `.env.example` as a reference.

### Step 4: Build and start the services

```bash
docker compose up --build -d
```

This command builds the images and starts the containers in detached mode.

### Step 5: Verify running containers

```bash
docker compose ps
```

### Step 6: Access the application

| Service | Local URL |
|---|---|
| Frontend | http://localhost:8080 |
| Backend | http://localhost:5000 |
| MongoDB | Internal Docker network |

## Useful Docker Commands

**Build images:**

```bash
docker compose build
```

**Start services:**

```bash
docker compose up -d
```

**Rebuild and start services:**

```bash
docker compose up --build -d
```

**View running containers:**

```bash
docker compose ps
```

**View service logs:**

```bash
docker compose logs
```

**View backend logs:**

```bash
docker compose logs -f api
```

**View frontend logs:**

```bash
docker compose logs -f web
```

**Stop services:**

```bash
docker compose down
```

**Stop services and remove database volume:**

```bash
docker compose down -v
```

Warning: The last command deletes the MongoDB persistent volume and its stored data. Use it only when you intentionally want to reset the database.

## Deployment on AWS EC2

The application was also deployed on an AWS EC2 Ubuntu instance.

### Deployment Process

1. Provision an EC2 instance running Ubuntu.
2. Install and configure Docker Engine and Docker Compose.
3. Clone the application repository onto the instance.
4. Configure the required environment variables.
5. Build and start the application using Docker Compose.
6. Configure the EC2 Security Group to allow the necessary application traffic.
7. Access the application using the EC2 public IP address.

### Deployment Access

| Service | Port |
|---|---|
| Frontend | 8080 |
| Backend API | 5000 |
| MongoDB | Internal only |

The frontend must use the EC2 public IP or an appropriate public hostname as its API URL when accessed through a remote browser.

For example:

```text
VITE_API_URL=http://YOUR_EC2_PUBLIC_IP:5000/api
```

Because Vite embeds this value during the production build, rebuild the frontend after changing it.

**Security note:** MongoDB should not be exposed publicly. Keep database access within the Docker network. For a production deployment, use HTTPS, secure API access, and appropriately restricted inbound rules.

## Key Concepts Practiced

Through this project, I gained practical experience with:

- Writing Dockerfiles for frontend and backend applications.
- Building optimized multi-stage Docker images.
- Containerizing a React application and a Node.js API.
- Managing multiple services using Docker Compose.
- Configuring communication between containers.
- Understanding the difference between container networking and browser-based API requests.
- Managing environment variables.
- Persisting MongoDB data using Docker volumes.
- Troubleshooting container startup and application connectivity issues.
- Deploying a containerized application on AWS EC2.

## Challenges and Troubleshooting

Some of the challenges encountered during implementation included:

- Docker Hub image download interruptions.
- Docker Desktop and WSL connectivity issues.
- Node.js and Vite build compatibility.
- Missing npm start scripts in the backend.
- JavaScript syntax errors in CORS configuration.
- Frontend-to-backend communication when deploying to a public EC2 IP.
- Container startup and database connectivity troubleshooting.

These issues provided practical experience in reading container logs, diagnosing errors, and resolving deployment problems.

## Future Improvements

- Configure Docker health checks.
- Add a production-ready reverse proxy.
- Implement HTTPS with SSL/TLS.
- Set up automated CI/CD using GitHub Actions.
- Add monitoring and logging.
- Improve secrets management.
- Deploy using a domain name.

## Author

**Hamzat Rukayat Abiodun**

GitHub: [@theHrDev](https://github.com/theHrDev)

Portfolio: [View Portfolio](https://hamzat-rukayat.web.app/)

---

*This project was built as part of my hands-on DevOps learning journey to develop practical skills in containerization, orchestration, and cloud deployment.*
