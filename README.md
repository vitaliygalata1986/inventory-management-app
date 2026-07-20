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
│   ├── schema.sql
│   ├── seeds.sql
│   ├── inventory_app.mwb
│   ├── inventory_app.png
│   └── requirements.md
├── .env.example                # Docker Compose environment example
├── docker-compose.yml          # Docker services configuration
└── README.md
```

## Database Schema

![Database Schema](database/inventory_app.png)

The `database` directory also includes the original project requirements (`requirements.md`) and the MySQL Workbench project file (`inventory_app.mwb`) used to design the database model.

## Getting Started

### Prerequisites

Before running the project, make sure you have installed:

- Docker
- Docker Compose
- Git

### Clone the repository

```bash
git clone https://github.com/vitaliygalata1986/inventory-management-app.git
cd inventory-management-app
```

### Run the application

Create the Docker environment file:

```bash
cp .env.example .env
```

Then build and start the containers:

```bash
docker compose up --build
```

Once the containers are running, the application will be available at:

- **Frontend:** http://localhost:8080
- **Backend API:** http://localhost:3001
- **MySQL:** localhost:3311

### Environment Variables

The project uses separate environment files for Docker and local development.

#### Docker

For Docker Compose, create a root `.env` file next to `docker-compose.yml` based on the root `.env.example` file:

```bash
cp .env.example .env
```

Example root `.env` file:

```env
MYSQL_ROOT_PASSWORD=root

SERVER_URL=http://localhost:3001
VITE_API_URL=http://localhost:3001/api
VITE_SOCKET_URL=http://localhost:3001
```

The root `.env` file is used by Docker Compose to configure the MySQL, backend, and frontend services.

The `.env` file should not be committed to Git because it may contain sensitive environment-specific values. Only `.env.example` should be committed.

#### Local Development

When running the application outside Docker, use the environment files inside the corresponding directories:

- `client/.env`
- `server/.env`

Create them from:

- `client/.env.example`
- `server/.env.example`

The root `.env` file is not used when running the client or server directly with npm.

### Reset Database

To restore the initial database state:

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
