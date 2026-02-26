# Drug Interaction and Prescription Safety Checker - Backend

FastAPI backend for the Drug Interaction and Prescription Safety Checker application.

## Features

- User authentication (login/register)
- Patient management
- Prescription management
- Drug interaction checking
- Alert system

## Structure

```
Backend/
├── main.py                 # Application entry point
├── requirements.txt        # Python dependencies
├── config/                 # Configuration files
│   ├── __init__.py
│   ├── settings.py        # Application settings
│   └── database.py        # Database configuration
├── routes/                 # API endpoints
│   ├── __init__.py
│   ├── auth.py            # Authentication routes
│   ├── patients.py        # Patient management routes
│   ├── prescriptions.py   # Prescription routes
│   └── alerts.py          # Alert routes
├── models/                 # Database models
│   └── __init__.py
├── services/              # Business logic
│   ├── __init__.py
│   └── drug_interaction.py # Drug interaction checking
└── utils/                  # Utility functions
    ├── __init__.py
    └── auth.py            # Authentication utilities
```

## Setup

1. Create a virtual environment:
```bash
python -m venv venv
```

2. Activate the virtual environment:
```bash
# Windows
venv\Scripts\activate

# Linux/Mac
source venv/bin/activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

5. Run the application:
```bash
python main.py
```

Or use uvicorn directly:
```bash
uvicorn main:app --reload
```

## API Documentation

Once the server is running, you can access:
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## API Endpoints

### Authentication
- POST `/api/auth/login` - User login
- POST `/api/auth/register` - User registration
- POST `/api/auth/logout` - User logout
- GET `/api/auth/me` - Get current user

### Patients
- GET `/api/patients/` - Get all patients
- GET `/api/patients/{id}` - Get patient by ID
- POST `/api/patients/` - Create new patient
- PUT `/api/patients/{id}` - Update patient
- DELETE `/api/patients/{id}` - Delete patient
- GET `/api/patients/{id}/medications` - Get patient medications

### Prescriptions
- POST `/api/prescriptions/` - Create prescription
- GET `/api/prescriptions/{id}` - Get prescription by ID
- GET `/api/prescriptions/patient/{id}` - Get patient prescriptions
- POST `/api/prescriptions/check-interactions` - Check drug interactions
- PUT `/api/prescriptions/{id}/status` - Update prescription status
- DELETE `/api/prescriptions/{id}` - Delete prescription

### Alerts
- GET `/api/alerts/` - Get all alerts
- GET `/api/alerts/patient/{id}` - Get patient alerts
- GET `/api/alerts/unacknowledged` - Get unacknowledged alerts
- POST `/api/alerts/{id}/acknowledge` - Acknowledge alert
- DELETE `/api/alerts/{id}` - Delete alert

## Technologies

- FastAPI - Modern web framework
- Pydantic - Data validation
- SQLAlchemy - ORM
- PostgreSQL - Database
- JWT - Authentication
- Uvicorn - ASGI server
