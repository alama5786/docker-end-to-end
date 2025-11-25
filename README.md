# Docker End-to-End Example (Node + Mongo)

## Run
docker compose up -d --build

## Test
# health
curl http://localhost:3000/health

# create an employee
curl -X POST -H "Content-Type: application/json" -d '{"name":"Aziz","role":"DevOps"}' http://localhost:3000/employee

# list employees
curl http://localhost:3000/employees

## Teardown
docker compose down -v
