
APP_CONTAINER=next-dev
DB_CONTAINER=opros_db

up:
	@echo "Билдим контейнеры"
	docker compose up --build -d

down:
	docker compose down

restart:
	docker compose down && docker compose up --build -d

migrate:
ifndef name
	$(error ❌ Укажи имя миграции: make migrate name=init)
endif
	@echo "Создание и применение миграции: $(name)"
	docker exec -it $(APP_CONTAINER) pnpm prisma migrate dev --name $(name)

generate:
	docker exec -it $(APP_CONTAINER) pnpm prisma generate

seed:
	docker exec -it $(APP_CONTAINER) pnpm prisma db seed