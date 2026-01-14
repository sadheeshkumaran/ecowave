# EcoWave – Full-Stack Application

EcoWave is a full-stack web application built for a fictional eco-friendly brand.
It allows users to browse sustainable products and enables admins to manage products through a CRUD dashboard.

## Project Overview
The goal of this project is to demonstrate real-world full-stack development skills, including:

* React frontend development
* REST API design with Express
* MongoDB database integration using MongoDB Atlas
* Proper project structure and environment configuration
* Debugging and problem-solving in a real setup

## Features
### User Features
* View all products
* View detailed product information
* Search products by name
* Filter products by category

### Admin Features
* Add new products
* Update existing products
* Delete products
* Client-side form validation

## Tech Stack
### Frontend

* React (Vite)
* React Router DOM
* Axios
* CSS (no UI frameworks)

### Backend

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose
* dotenv
* nodemon

## Project Structure
```
ecowave/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   ├── .env
│   └── package.json
│
├── src/
│   ├── components/
│   ├── pages/
│   ├── services/
│   ├── App.jsx
│   └── main.jsx
│
├── public/
├── index.html
├── vite.config.js
├── package.json
└── README.md

```

## API Endpoints

| Method | Endpoint            | Description       |
| ------ | ------------------- | ----------------- |
| GET    | `/api/products`     | Get all products  |
| GET    | `/api/products/:id` | Get product by ID |
| POST   | `/api/products`     | Create a product  |
| PUT    | `/api/products/:id` | Update a product  |
| DELETE | `/api/products/:id` | Delete a product  |

## Database Schema (Product)

``` 
{
  name: String,
  category: String,
  description: String,
  price: Number,
  imageUrl: String
}

```
## Environment Variables

Create a .env file inside the __backend__ folder:
```
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string

```

## How to Run the Project Locally

### 1️⃣ Start Backend
```
cd backend
npm install
npm run dev

```
*Backend runs at:*
```
http://localhost:5000

```

### 2️⃣ Start Frontend

```
npm install
npm run dev
```
*Frontend runs at:*
```
http://localhost:5173

```

## Testing the Application

* Visit /admin to add products
* Refresh the page to verify MongoDB persistence
* Visit /products to view all products
* Click a product to view detailed information

## Key Learnings

* Built a complete full-stack CRUD application
* Integrated MongoDB Atlas using environment variables
* Handled real-world setup and debugging issues
* Followed clean project structure and best practices

## Future Enhancements

* Authentication and authorization (Admin login)
* Pagination
* Image uploads
* API documentation
* Deployment to cloud platforms

## Author

**Sadheeshkumaran**


