# Inventory Management App

A full-stack inventory management application built with React, Express.js, MySQL, Socket.IO, and Docker.

## Overview

Inventory Management App is a full-stack web application designed to manage inventory deliveries and products.

The application provides separate Orders and Products pages, allowing users to browse inventory deliveries, view products, filter products by type, inspect order details, and delete orders or products with confirmation dialogs.

It also features real-time active browser session tracking using Socket.IO and is fully containerized with Docker for easy deployment and development.

## Features

- Separate Orders and Products pages
- Navigation menu for switching between pages
- Top menu with real-time date and time
- Real-time active browser sessions counter using Socket.IO
- View all orders
- View all products
- Filter products by product type
- Display order details without leaving the page
- Display product information for each order
- Display prices in USD and UAH
- Display warranty dates in multiple formats
- Display order creation dates in multiple formats
- Delete orders with confirmation dialog
- Delete products with confirmation dialog
- Full-stack client-server architecture
- Dockerized deployment with Docker Compose

## Technology Stack

### Frontend

- React 19
- React Router
- Redux Toolkit
- React Redux
- Axios
- Socket.IO Client
- Bootstrap 5
- Bootstrap Icons
- Animate.css
- CSS3
- Vite

### Backend

- Node.js
- Express.js
- Socket.IO
- MySQL2
- dotenv
- CORS

### Database

- MySQL 8

### DevOps

- Docker
- Docker Compose
- Nginx

### Development Tools

- Git
- ESLint
- Nodemon

## Project Highlights

- Component-based architecture
- Global state management with Redux Toolkit
- Client-side routing with React Router
- Real-time communication using Socket.IO
- RESTful API built with Express.js
- ES6+ JavaScript features
- CSS animations using Animate.css
- Responsive UI built with Bootstrap 5
- Environment-based configuration for Docker and local development

## Project Structure

```text
inventory-management-app/
├── client/                     # React frontend
├── server/                     # Express.js backend API
├── database/
│   ├── schema.sql              # Database schema
│   ├── seeds.sql               # Initial database data
│   ├── inventory_app.mwb       # MySQL Workbench model
│   ├── inventory_app.png       # Database diagram
│   └── requirements.md         # Original project requirements
├── screenshots/                # Application screenshots
├── .env.example                # Docker Compose environment example
├── docker-compose.yml          # Docker services configuration
└── README.md
```

## Database Schema

![Database Schema](database/inventory_app.png)

The `database` directory also includes the original project requirements (`requirements.md`) and the MySQL Workbench project file (`inventory_app.mwb`) used to design the database model.

## Getting Started

### Prerequisites

Before running the project, make sure you have installed the required software.

For Docker:

- Git
- Docker
- Docker Compose

For local development without Docker:

- Git
- Node.js
- npm
- MySQL 8

### Clone the Repository

```bash
git clone https://github.com/vitaliygalata1986/inventory-management-app.git
cd inventory-management-app
```

## Run with Docker

Create the root Docker environment file:

```bash
cp .env.example .env
```

The root `.env` file should contain:

```env
MYSQL_ROOT_PASSWORD=root

SERVER_URL=http://localhost:3001
VITE_API_URL=http://localhost:3001/api
VITE_SOCKET_URL=http://localhost:3001
```

Build and start all containers:

```bash
docker compose up --build
```

Once the containers are running, the application will be available at:

- **Frontend:** http://localhost:8080
- **Orders API:** http://localhost:3001/api/orders
- **Products API:** http://localhost:3001/api/products
- **MySQL:** localhost:3311

To run the containers in the background:

```bash
docker compose up --build -d
```

To stop the application:

```bash
docker compose down
```

## Run Locally Without Docker

Before starting the application locally, make sure MySQL is running.

### 1. Initialize the Database

Create and initialize the database using:

- `database/schema.sql`
- `database/seeds.sql`

You can execute these files using MySQL Workbench, phpMyAdmin, or the MySQL command-line client.

Using the MySQL command line:

```bash
mysql -u root -p < database/schema.sql
mysql -u root -p inventory_app < database/seeds.sql
```

### 2. Configure the Frontend

Create the frontend environment file:

```bash
cp client/.env.example client/.env
```

The `client/.env` file should contain:

```env
VITE_API_URL=http://localhost:3001/api
VITE_SOCKET_URL=http://localhost:3001
```

Install the frontend dependencies:

```bash
cd client
npm install
```

Start the Vite development server:

```bash
npm run dev
```

The frontend will be available at:

- **Frontend:** http://localhost:5173

### 3. Configure the Backend

Open a second terminal and return to the project root.

Create the backend environment file:

```bash
cp server/.env.example server/.env
```

The `server/.env` file should contain:

```env
PORT=3001
SERVER_URL=http://localhost:3001

DB_HOST=localhost
DB_PORT=3306
DB_NAME=inventory_app
DB_USER=root
DB_PASSWORD=root
```

Update `DB_PASSWORD` if your local MySQL root password is different.

Install the backend dependencies:

```bash
cd server
npm install
```

Start the backend development server:

```bash
npm run dev
```

The backend API will be available at:

- **Orders API:** http://localhost:3001/api/orders
- **Products API:** http://localhost:3001/api/products

The frontend and backend must run at the same time in separate terminals.

## Environment Variables

The project uses separate environment files for Docker and local development.

### Docker Environment

The root `.env` file is used only by Docker Compose:

```text
inventory-management-app/.env
```

Create it from:

```text
inventory-management-app/.env.example
```

The root `.env` configures:

- MySQL root password
- Backend public URL
- Frontend API URL
- Socket.IO server URL

### Local Development Environment

When running the application without Docker, use:

```text
client/.env
server/.env
```

Create them from:

```text
client/.env.example
server/.env.example
```

The root `.env` file is not used when running the client or server directly with npm.

Environment files containing passwords or deployment-specific values should not be committed to Git. Only the `.env.example` files should be committed.

## Reset the Docker Database

To remove the existing MySQL volume and restore the initial database state:

```bash
docker compose down -v
docker compose up --build
```

This removes the MySQL volume, recreates the database, and automatically executes `schema.sql` and `seeds.sql`.

> **Warning:** This command permanently deletes all data stored in the MySQL Docker volume.

## Application Routes

| Route       | Description   |
| ----------- | ------------- |
| `/orders`   | Orders page   |
| `/products` | Products page |

## API Endpoints

| Method | Endpoint             | Description                            |
| ------ | -------------------- | -------------------------------------- |
| GET    | `/api/orders`        | Get all orders                         |
| GET    | `/api/orders/:id`    | Get a specific order with its products |
| DELETE | `/api/orders/:id`    | Delete an order                        |
| GET    | `/api/products`      | Get all products                       |
| DELETE | `/api/products/:id`  | Delete a product                       |
| GET    | `/api/product-types` | Get all product types                  |

## Screenshots

### Orders

![Orders](screenshots/orders.png)

### Order Details

![Order Details](screenshots/order-details.png)

### Products

![Products](screenshots/products.png)

### Delete Order Confirmation

![Delete Order Confirmation](screenshots/delete-confirmation-order.png)

### Delete Product Confirmation

![Delete Product Confirmation](screenshots/delete-confirmation-product.png)

## Live Demo

- **Application:** http://31.131.31.48:8080/orders
- **Products:** http://31.131.31.48:8080/products

### API

- **Orders API:** http://31.131.31.48:3001/api/orders
- **Products API:** http://31.131.31.48:3001/api/products
