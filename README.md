# TypeSafeStack

A full-stack application with TypeScript frontend and Python backend.

## Frontend

The frontend is built with React, TypeScript, and Vite. It includes:

- **Login Page** (`/login`): User authentication
- **Register Page** (`/register`): User registration
- **Protected Home Page** (`/`): Accessible only when logged in

### Key Features

- JWT-based authentication with automatic token refresh
- Protected routes using React Router
- Form validation and error handling
- Responsive design with inline styles

### Running the Frontend

```bash
cd frontend
npm install
npm run dev
```

## Backend

The backend is built with Python, Django, and Ninja API framework.

### Running the Backend

```bash
cd backend
# Install dependencies and run the server
```

## API Endpoints

- `POST /api/users/login` - User login
- `POST /api/users/create-user` - User registration
- `POST /api/users/logout` - User logout
- `POST /api/users/refresh` - Token refresh

## Development

The frontend is located in the `/frontend` directory and the backend in `/backend`.
