# Coffee R Us ☕

A React-based coffee e-commerce application built with React, Vite and JSON Server. Coffee R Us allows customers to browse and search coffee products while administrators manage the product catalogue.

## Features

### Customer Features
- Browse available coffee products.
- Search products by name.
- Filter products by origin.
- View product information and prices.
- Responsive application layout.

### Admin Features
- Add new coffee products.
- View existing products.
- Update product information and prices.
- Delete products from the catalogue.

### Technical Features
- Custom React hook for product management.
- React hooks including `useState`, `useEffect` and `useCallback`.
- REST API integration using Fetch API.
- Client-side routing with React Router.
- JSON Server as a simulated backend.
- Automated component and hook testing.

## Technologies Used

- React
- JavaScript (ES6+)
- Vite
- React Router DOM
- JSON Server
- CSS3
- Vitest
- React Testing Library

## Project Structure

```text
coffee-r-us/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   └── Navbar.jsx
│   ├── hooks/
│   │   ├── useProducts.js
│   │   └── useProducts.test.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Shop.jsx
│   │   ├── Shop.test.jsx
│   │   ├── AdminPortal.jsx
│   │   └── AdminPortal.test.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── setupTests.js
├── db.json
├── package.json
└── vite.config.js
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/muna343/coffee-r-us.git
cd coffee-r-us
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the backend

In one terminal, run:

```bash
npm run server
```

The JSON Server backend runs at:

`http://localhost:3002`

The products API is available at:

`http://localhost:3002/products`

### 4. Start the frontend

Open a second terminal in the project directory and run:

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

## Application Routes

| Route | Description |
|---|---|
| `/` | Home page |
| `/shop` | Browse and search coffee products |
| `/admin` | Admin product management portal |

## API Operations

The application uses JSON Server to simulate backend functionality.

| HTTP Method | Operation | Endpoint |
|---|---|---|
| GET | Fetch products | `/products` |
| POST | Add a product | `/products` |
| PATCH | Update a product | `/products/:id` |
| DELETE | Delete a product | `/products/:id` |

Product data is stored in `db.json`.

## Running Tests

Run the test suite using:

```bash
npm test
```

The tests cover:
- Product fetching and error handling.
- Adding, updating and deleting products.
- Product display.
- Product search.
- Product filtering.

## Production Build

To create a production build, run:

```bash
npm run build
```

The generated production files are placed in the `dist/` directory.

## Author

Muna Hussein Maalim

GitHub: [@muna343](https://github.com/muna343)

## License

This project was developed as part of a Software Engineering course project.
