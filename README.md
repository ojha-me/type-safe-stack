# TypeSafeStack

A full-stack template combining React + TypeScript frontend with Django + Ninja API backend, featuring automatic type generation from Pydantic schemas to ensure type safety across the entire stack.

## Features

- **Type Safety Across Stack**: Auto-generate TypeScript types from Django Pydantic schemas
- **Modern Frontend**: React 19 + TypeScript + Vite with hot reload
- **Robust Backend**: Django + Ninja API with JWT authentication
- **Database**: PostgreSQL with Docker containerization
- **Authentication**: JWT-based auth with automatic token refresh
- **Development Tools**: Docker Compose, Makefile, ESLint, and more

## Quick Start

### Prerequisites

- Docker and Docker Compose
- Node.js 18+ and npm (for frontend development)
- Python 3.10+ (for backend development)

### 1. Clone the Repository

```bash
git clone https://github.com/ojha-me/type-safe-stack.git
cd type-safe-stack
```

### 2. Environment Setup

#### Backend Environment

Copy the example environment files:

```bash
cp backend/.env.example backend/.env
cp backend/.env.db.example backend/.env.db
```

Edit `backend/.env` and `backend/.env.db` with your configuration:

- `backend/.env`: General backend settings
- `backend/.env.db`: Database credentials

#### Frontend Environment

```bash
cp frontend/.env.example frontend/.env.development
```

### 3. Build and Run with Docker

```bash
make build
make up
make migrate
```

This will:
- Build Docker images
- Start PostgreSQL, Django backend, and expose ports
- Run database migrations

### 4. Generate TypeScript Types

After the backend is running:

```bash
make types
```

This generates TypeScript interfaces from your Pydantic schemas in `frontend/src/types/`.

### 5. Run Frontend (Development)

In a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Visit `http://localhost:5173` to see the app.

## Project Structure

```
type-safe-stack/
├── backend/                 # Django + Ninja API backend
│   ├── config/             # Django settings
│   ├── users/              # User authentication app
│   │   ├── api.py          # API endpoints
│   │   ├── schemas.py      # Pydantic schemas (source of truth for types)
│   │   └── models.py       # Django models
│   ├── scripts/            # Type generation scripts
│   └── pyproject.toml      # Python dependencies
├── frontend/               # React + TypeScript frontend
│   ├── src/
│   │   ├── api/            # API client functions
│   │   ├── components/     # React components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── types/          # Auto-generated TypeScript types
│   │   └── App.tsx         # Main app component
│   └── package.json        # Node dependencies
├── docker-compose.yml      # Multi-service orchestration
├── Makefile                # Development shortcuts
└── README.md
```

## Development Workflow

### Backend Development

1. **Add new Pydantic schemas** in `backend/users/schemas.py`
2. **Run type generation**: `make types`
3. **Update API endpoints** in `backend/users/api.py`
4. **Test changes** with `make logs` or direct API calls

### Frontend Development

1. **Install dependencies**: `cd frontend && npm install`
2. **Start dev server**: `npm run dev`
3. **Use generated types** from `src/types/users/schemas.ts`
4. **Build for production**: `npm run build`

### Database Operations

```bash
make makemigrations  # Create new migrations
make migrate         # Apply migrations
make db-reset        # Reset database (WARNING: destroys data)
```

## API Endpoints

The backend provides the following endpoints:

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/users/login` | User authentication |
| POST | `/api/users/create-user` | User registration |
| POST | `/api/users/logout` | User logout |
| POST | `/api/users/refresh` | Token refresh |

## Using for Your Own Project

### 1. Customize Authentication

- Modify schemas in `backend/users/schemas.py`
- Update models in `backend/users/models.py`
- Adjust API endpoints in `backend/users/api.py`
- Regenerate types with `make types`

### 2. Add New Apps/Modules

1. Create new Django app: `cd backend && python manage.py startapp your_app`
2. Add Pydantic schemas for your app
3. Update the type generation script to include your new schemas
4. Integrate with frontend

### 3. Frontend Customization

- Add new pages/routes in `frontend/src/App.tsx`
- Create components in `frontend/src/components/`
- Use generated types for API calls

### 4. Deployment

1. Update environment files for production
2. Build frontend: `cd frontend && npm run build`
3. Configure production server (nginx, etc.)
4. Deploy containers to your platform

## Docker Services

- **db**: PostgreSQL 16 database
- **backend**: Django application on port 8000

## Key Technologies

### Backend
- **Django**: Web framework
- **Ninja API**: Fast API framework for Django
- **Pydantic**: Data validation
- **PostgreSQL**: Database
- **JWT**: Authentication

### Frontend
- **React 19**: UI library
- **TypeScript**: Type safety
- **Vite**: Build tool
- **React Query**: Data fetching
- **React Router**: Navigation

### DevOps
- **Docker**: Containerization
- **Docker Compose**: Multi-service orchestration

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Ensure types are regenerated if schemas changed
5. Test both frontend and backend
6. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

---

Built with love for type-safe full-stack development
