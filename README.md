# MERN E-Commerce Application

A full-stack e-commerce application built with MongoDB, Express.js, React, and Node.js with JWT authentication.

## Features

### Backend Features
- ✅ JWT Authentication & Authorization
- ✅ User Registration & Login
- ✅ Admin Role Management
- ✅ Product CRUD Operations
- ✅ Protected Routes
- ✅ MongoDB Integration
- ✅ Password Hashing (bcrypt)
- ✅ CORS Configuration
- ✅ Environment Variables

### Frontend Features
- ✅ React with Hooks
- ✅ React Router for Navigation
- ✅ Context API for State Management
- ✅ JWT Token Management
- ✅ Protected Routes
- ✅ Admin Dashboard
- ✅ Shopping Cart
- ✅ Product Management
- ✅ Responsive Design
- ✅ Error Handling

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- Git

### Backend Setup
```bash
cd ecom-backend
npm install
```

Create `.env` file:
```
PORT=5000
MONGO_URL=mongodb://localhost:27017/ecom-backend-inte
JWT_SECRET=your-super-secret-jwt-key-change-in-production
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

Start backend:
```bash
npm run dev
```

### Frontend Setup
```bash
cd ecom-backend/ecom-frontend
npm install
npm run dev
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Products
- `GET /api/getproduct` - Get all products (Public)
- `POST /api/postProduct` - Create product (Admin only)
- `PUT /api/updateProduct/:id` - Update product (Admin only)
- `DELETE /api/deleteProduct/:id` - Delete product (Admin only)

### Test
- `GET /` - API status
- `GET /api/test/health` - Health check

## Usage

### Creating Admin User
1. Register first user (automatically becomes admin)
2. Or check "Register as Admin" during registration

### Testing the Application
1. Start backend server: `npm run dev`
2. Start frontend server: `npm run dev` (in frontend folder)
3. Visit `http://localhost:5173`
4. Register/Login
5. Browse products
6. Add products (admin only)
7. Manage cart

## Project Structure

```
ecom-backend/
├── config/
│   └── db.js
├── controller/
│   ├── authController.js
│   └── productController.js
├── middleware/
│   └── auth.js
├── model/
│   ├── Product.js
│   └── User.js
├── routes/
│   ├── authRoute.js
│   ├── productRoute.js
│   └── testRoute.js
├── ecom-frontend/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── services/
│       └── [React components]
├── .env
├── index.js
└── package.json
```

## Technologies Used

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT (jsonwebtoken)
- bcryptjs
- CORS
- dotenv

### Frontend
- React 18
- React Router DOM
- Axios
- Context API
- Vite

## Deployment

### Backend (Render)
1. Push to GitHub
2. Connect to Render
3. Add environment variables
4. Deploy

### Frontend (Vercel)
1. Push to GitHub
2. Connect to Vercel
3. Deploy

## Contributing
1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## License
MIT License