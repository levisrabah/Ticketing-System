.PHONY: setup start stop seed test

setup:
	@echo "Building and starting services..."
	docker-compose up --build -d

start:
	@echo "Starting services..."
	docker-compose up -d

stop:
	@echo "Stopping services..."
	docker-compose down

seed:
	@echo "Seeding the database..."
	docker-compose exec server npx prisma db seed

test:
	@echo "Running backend tests..."
	docker-compose exec server npm test
