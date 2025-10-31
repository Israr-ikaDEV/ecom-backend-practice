# E-Commerce Backend Practice (MERN Stack)

## Project Overview
This is a practice backend project for an e-commerce application using the MERN stack. The backend is built with Node.js, Express, MongoDB, and includes JWT authentication, user and product management, and image uploads using Cloudinary.

## Features
- **User Authentication:** Register, login, and get user profile.
- **Admin Access:** Add, update, and delete products.
- **Products Management:** CRUD operations for products.
- **Image Uploads:** Users can upload profile pictures, and products can have images, both stored in Cloudinary.
- **JWT Protected Routes:** Secure routes using JWT middleware.
- **MongoDB Database:** Stores users and products.

## Tech Stack
- Node.js
- Express.js
- MongoDB & Mongoose
- JWT for authentication
- Bcrypt for password hashing
- Multer & Cloudinary for image uploads
- dotenv for environment variables
- cors & morgan for middleware support

## Project Structure
```
project-root/
├── config/
│   ├── db.js
│   └── cloudinary.js
├── controllers/
│   ├── productController.js
│   └── userController.js
├── middleware/
│   ├── authMiddleware.js
│   └── uploadMiddleware.js
├── models/
│   ├── Product.js
│   └── User.js
├── routes/
│   ├── productRoutes.js
│   └── userRoutes.js
├── server.js
├── package.json
├── .env
└── README.md
```

## Environment Variables (.env)
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/ecomdb
JWT_SECRET=mysecretkey
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

## Installation
1. Clone the repository:
```bash
git clone <repo-url>
```
2. Install dependencies:
```bash
npm install
```
3. Create a `.env` file with your MongoDB and Cloudinary credentials.
4. Start the server:
```bash
npm run dev
```

## API Endpoints
### Users
- **POST /api/users/register** - Register new user with optional profile image
- **POST /api/users/login** - Login user
- **GET /api/users/profile** - Get logged-in user's profile (JWT protected)

### Products
- **GET /api/products** - Get all products
- **GET /api/products/:id** - Get single product
- **POST /api/products** - Add new product (Admin JWT required)
- **PUT /api/products/:id** - Update product (Admin JWT required)
- **DELETE /api/products/:id** - Delete product (Admin JWT required)

## Example curl
```bash
# Register user with profile picture
curl -X POST http://localhost:5000/api/users/register \
  -H "Content-Type: multipart/form-data" \
  -F "name=John Doe" \
  -F "email=john@example.com" \
  -F "password=123456" \
  -F "profileImage=@/path/to/image.jpg"

# Login
curl -X POST http://localhost:5000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"123456"}'

# Add product with image
curl -X POST http://localhost:5000/api/products \
  -H "Authorization: Bearer <token>" \
  -F "name=Wireless Mouse" \
  -F "brand=Logitech" \
  -F "category=Electronics" \
  -F "description=Smooth wireless mouse" \
  -F "price=20" \
  -F "countInStock=50" \
  -F "image=@/path/to/mouse.jpg"
```

## Notes
- Ensure Cloudinary credentials are correct to avoid `Must supply api_key` errors.
- Use correct field names (`profileImage` for user, `image` for product) when uploading files.
- JWT token is required for protected routes.

## Author
Israr Khan

## License
MIT