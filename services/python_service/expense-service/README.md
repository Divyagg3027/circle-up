\# CircleUp – Expense Management Service



\## Overview

Python FastAPI microservice for managing group expenses, splitting expenses among members, and tracking settlements.



\## Technology Stack

\- Python 3.12

\- FastAPI

\- SQLAlchemy

\- PostgreSQL

\- Alembic

\- Pydantic

\- Pytest



\## Features

\- Create, retrieve and delete group expenses.

\- Equal, exact and percentage-based expense splitting.

\- Decimal precision and rounding handling.

\- Create and retrieve settlements.

\- Mark settlements as completed.

\- Validate settlement amounts and participants.

\- Atomic expense and split creation with transaction rollback.



\## Project Structure

```text

expense-service/

├── alembic/

├── app/

│   ├── api/

│   ├── core/

│   ├── database/

│   ├── grpc\_clients/

│   ├── models/

│   ├── repositories/

│   ├── routers/

│   ├── schemas/

│   ├── services/

│   └── main.py

├── tests/

├── .gitignore

├── alembic.ini

├── requirements.txt

└── README.md

```



\## API Endpoints



\### Expenses

| Method | Endpoint | Description |

|---|---|---|

| GET | `/expenses/health` | Expense API health |

| POST | `/expenses/` | Create expense |

| GET | `/expenses/group/{group\_id}` | List group expenses |

| GET | `/expenses/{expense\_id}` | Retrieve expense |

| DELETE | `/expenses/{expense\_id}` | Delete expense |



\### Settlements

| Method | Endpoint | Description |

|---|---|---|

| POST | `/settlements/` | Create settlement |

| GET | `/settlements/group/{group\_id}` | List group settlements |

| GET | `/settlements/{settlement\_id}` | Retrieve settlement |

| PATCH | `/settlements/{settlement\_id}/complete` | Complete settlement |

| DELETE | `/settlements/{settlement\_id}` | Delete settlement |



\## Local Setup



\### 1. Create and activate virtual environment

```powershell

py -3.12 -m venv .venv

.\\.venv\\Scripts\\Activate.ps1

```



\### 2. Install dependencies

```powershell

pip install -r requirements.txt

```



\### 3. Configure PostgreSQL

Create a `.env` file containing the required database connection settings. Never commit database credentials.



\### 4. Run migrations

```powershell

python -m alembic upgrade head

```



\### 5. Start the service

```powershell

uvicorn app.main:app --reload --port 8001

```



\## API Documentation

\- Swagger UI: http://127.0.0.1:8001/docs

\- ReDoc: http://127.0.0.1:8001/redoc

\- Health: http://127.0.0.1:8001/health



\## Run Tests

```powershell

python -m pytest -v

```



Current automated test result: \*\*28 passed\*\*.



\## Planned Integration

\- Group membership validation through Group Service.

\- Shared authentication integration.

\- REST/gRPC inter-service communication.

\- API Gateway integration.



\## Developer

CircleUp – Python Backend Development Team



