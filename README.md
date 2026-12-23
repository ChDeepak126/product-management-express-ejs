# Product Management with Express and EJS

## Overview

This is a server-rendered product management application built with Node.js, Express, EJS, and MongoDB. Products are displayed as cards instead of a table.

The application supports:

- Adding a product
- Viewing products as cards
- Editing a product
- Deleting a product

All rendering happens on the server. Mongoose persists data in MongoDB.

## Technology Stack

| Technology | Purpose |
| --- | --- |
| Node.js | JavaScript runtime |
| Express | Web server and routes |
| EJS | Server-side page templates |
| Mongoose | MongoDB object modeling |
| MongoDB | Persistent database |
| HTML/CSS | Interface and card layout |

## Project Structure

```text
product-management/
├── app.js
├── .env.example
├── .gitignore
├── package.json
├── public/
│   └── style.css
├── views/
│   └── index.ejs
└── README.md
```

### Folder and File Descriptions

- `app.js` - Starts the server, creates the MongoDB model, and implements CRUD routes.
- `.env.example` - Safe starter configuration; copy it to `.env` and adjust it for your MongoDB instance.
- `.gitignore` - Excludes local environment files, dependencies, and generated output from Git.
- `package.json` - Contains npm scripts and dependencies.
- `views/index.ejs` - Defines the form and card layout.
- `public/style.css` - Defines static page styling and card presentation.

## Product Data Model

| Field | Type | Example |
| --- | --- | --- |
| `name` | String | Laptop |
| `price` | Number | 75000 |
| `category` | String | Electronics |
| `stock` | Number | 12 |

## How the Application Works

1. `app.js` connects to MongoDB and creates a Mongoose `Product` model.
2. The Express server listens on port `3000`.
3. `GET /` loads every product from MongoDB.
4. The products and optional edit record are passed to `views/index.ejs`.
5. EJS renders a form and one card for each product.
6. `POST /add` creates a product and redirects to the list.
7. The Edit link supplies an `edit` query parameter.
8. The selected product is loaded into the form for updating.
9. `POST /update/:id` updates the document.
10. `POST /delete/:id` removes the document.

## Prerequisites

- Node.js 18 or newer
- npm
- MongoDB or Docker

Verify Node.js and npm:

```bash
node --version
npm --version
```

## Database Setup

The application reads `MONGO_URI` from `.env`. For a local MongoDB instance without authentication, copy `.env.example` to `.env`:

```bash
cp -n .env.example .env
```

Start a local MongoDB container:

```bash
docker run --name product-management-mongo \
  -p 27017:27017 \
  -d mongo
```

The example connection points to the `productdb` database on localhost. Update `MONGO_URI` in `.env` if your MongoDB host, port, authentication, or database differs. Do not commit `.env`.

## Run the Application

```bash
npm install
npm start
```

Run these commands from the project root (the directory containing this README and `package.json`). Before starting for the first time, copy `.env.example` to `.env` and configure the MongoDB connection. The `-n` option preserves an existing `.env`.

Open:

```text
http://localhost:3000
```

## Available Routes

| Method | Route | Purpose |
| --- | --- | --- |
| GET | `/` | List all product cards |
| POST | `/add` | Create a product |
| POST | `/update/:id` | Update a product |
| POST | `/delete/:id` | Delete a product |

## Troubleshooting

### Cannot connect to MongoDB

- Ensure MongoDB or the Docker container is running.
- Verify the host, port, credentials, database name, and `authSource`.

### Card styles are missing

- Confirm `public/style.css` exists.
- Confirm the server started successfully.
- Refresh the browser to clear the page cache.

### The application cannot start

Check that dependencies were installed with `npm install` and that port `3000` is available.

## Security Note

Local connection settings belong in `.env`, which is ignored by Git. Keep credentials out of source control and use a secrets manager or deployment environment variables outside local development.
