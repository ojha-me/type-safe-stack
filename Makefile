COMPOSE_CMD = docker-compose
BACKEND_SERVICE = backend

.PHONY: help build up down logs migrate makemigrations types shell

help: ## Show help
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "\033[36m%-20s\033[0m %s\n", $$1, $$2}'

build: ## Build Docker images
	$(COMPOSE_CMD) build

up: ## Start all services
	$(COMPOSE_CMD) up -d

down: ## Stop all services
	$(COMPOSE_CMD) down

logs: ## View logs
	$(COMPOSE_CMD) logs -f

migrate: ## Run migrations
	$(COMPOSE_CMD) exec $(BACKEND_SERVICE) python manage.py migrate

makemigrations: ## Create migrations
	$(COMPOSE_CMD) exec $(BACKEND_SERVICE) python manage.py makemigrations

types: ## Generate TypeScript types
	cd backend && source .venv/bin/activate && python manage.py shell < scripts/generate_pydantic_ts_types.py

shell: ## Open backend shell
	$(COMPOSE_CMD) exec $(BACKEND_SERVICE) bash

db-reset: down ## Reset database
	$(COMPOSE_CMD) down -v
	$(MAKE) up
	sleep 5
	$(MAKE) migrate