## Todo-app

This is a Todo application that helps you manage tasks in a simple and organized way. Built with a modern microservice approach.


- **Frontend**: React + DaisyUI

- **Backend**: Go (REST API)

- **Containerization**: Docker

- **Orchestration**: Kubernetes

- **Live Preview**: Netlify


>🌐 Live Preview: https://todo-microservice-app.netlify.app/

The frontend communicates with a Go REST API backend.

### Features

1. #### You can create a new todo with:

    - *Title*: The name of the task

    - *Description*: A short note about the task

    - *Date / Due Date*: When the task should be completed

2. #### View Tasks

    - All created todos are displayed in a list format.

    - You can see the title, description, and date for each task at a glance.

3. #### Delete Task

    - Remove a task once it is completed or no longer needed.

4. #### Simple and Interactive UI

     Built with React + DaisyUI, so it’s easy to use and visually appealing.

5. #### Backend API

    The backend is a Go REST API that handles storing, retrieving, and deleting tasks.


## Tech Stack
1. #### Frontend
    - React
    - DaisyUI
    - Tailwind CSS

2. #### Backend
    - Go (Golang)
    - REST API

3. #### DevOps

    - Docker (for containerization of frontend & backend)

    - Kubernetes (scalable containers)

## Quick Start (Kubernetes)

```
git clone https://github.com/priyanshsao/Todo-app.git

cd Todo-app
```

#### Apply the server Pod and Service files:

```
kubectl apply -f ./server/
kubectl apply -f ./ui/
```
