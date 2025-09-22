# KUSDA Church Choir Music Concert Ticketing System

This is a complete, production-ready ticketing system for the KUSDA Church Choir Music Concert. It includes a Node.js backend, a React frontend, and is fully containerized with Docker.

## Features

- **User Flow**: Purchase tickets, receive QR code tickets via email.
- **Admin Panel**: Manage attendees, check-in with QR code scanner.
- **Payment Integration**: M-Pesa Daraja API for STK push payments.
- **Email Notifications**: Send tickets via SMTP/SendGrid.
- **Secure**: JWT authentication for admin, HMAC-signed QR codes.

## Tech Stack

- **Backend**: Node.js, Express, TypeScript, Prisma, PostgreSQL
- **Frontend**: React, Vite, TailwindCSS
- **Infrastructure**: Docker, Docker Compose, Nginx

## Repository Layout

```
.
├── .env.example
├── .gitignore
├── .github/
│   └── workflows/
│       └── ci.yml
├── Makefile
├── README.md
├── client/
│   ├── Dockerfile
│   ├── package.json
│   └── ...
├── docker-compose.yml
└── server/
    ├── Dockerfile
    ├── package.json
    └── ...
```

## Getting Started

### Prerequisites

- Docker
- Docker Compose
- Node.js (for local development)

### Setup

1. **Clone the repository**:

   ```bash
   git clone <repository-url>
   cd <repository-directory>
   ```

2. **Create a `.env` file** from the example:

   ```bash
   cp .env.example .env
   ```

3. **Fill in the environment variables** in the `.env` file. See the [Environment Variables](#environment-variables) section for more details.

4. **Build and start the services**:

   ```bash
   make setup
   ```

   This command will build the Docker images and start the containers.

5. **Seed the database** with an admin user:

   ```bash
   make seed
   ```

   The default admin credentials are:
   - **Email**: `admin@kusda.local`
   - **Password**: `P@ssw0rd123`

### Running the Application

- **Start the services**: `make start`
- **Stop the services**: `make stop`
- **View logs**: `docker-compose logs -f`

## Environment Variables

| Variable                  | Description                                      |
| ------------------------- | ------------------------------------------------ |
| `DATABASE_URL`            | PostgreSQL connection string.                    |
| `JWT_SECRET`              | Secret key for signing JWTs.                     |
| `HMAC_SECRET_KEY`         | Secret key for signing QR codes.                 |
| `MPESA_CONSUMER_KEY`      | M-Pesa Daraja API consumer key.                  |
| `MPESA_CONSUMER_SECRET`   | M-Pesa Daraja API consumer secret.               |
| `MPESA_BUSINESS_SHORT_CODE` | M-Pesa business short code.                      |
| `MPESA_PASSKEY`           | M-Pesa passkey.                                  |
| `MPESA_CALLBACK_URL`      | URL for M-Pesa to send payment callbacks to.     |
| `SMTP_HOST`               | SMTP server host.                                |
| `SMTP_PORT`               | SMTP server port.                                |
| `SMTP_USER`               | SMTP username.                                   |
| `SMTP_PASS`               | SMTP password.                                   |
| `EMAIL_FROM`              | Email address to send tickets from.              |

## API Endpoints

- `POST /api/tickets`: Purchase a ticket.
- `POST /api/payments/callback`: M-Pesa callback URL.
- `POST /api/auth/login`: Admin login.
- `GET /api/admin/attendees`: Get all attendees (admin only).
- `POST /api/admin/check-in`: Check-in an attendee with a QR code (admin only).

## Running Tests

- **Backend tests**: `make test`

