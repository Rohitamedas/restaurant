# Hotel Management System

A comprehensive hotel management system built with the MERN stack (MongoDB, Express.js, React, Node.js).

## Features

### Core Functionality
- **Dashboard**: Real-time statistics and analytics
  - Room occupancy rates
  - Today's check-ins/check-outs
  - Revenue tracking
  - Recent bookings overview

- **Room Management**: 
  - Add, edit, and delete rooms
  - Track room status (Available, Occupied, Maintenance, Reserved)
  - Multiple room types (Single, Double, Suite, Deluxe, Presidential)
  - Amenities management
  - Floor and capacity tracking

- **Booking Management**:
  - Create and manage reservations
  - Check-in/Check-out functionality
  - Booking status tracking
  - Payment status management
  - Special requests handling

- **Guest Management**:
  - Guest profiles with complete information
  - ID verification details
  - VIP status tracking
  - Address management
  - Search functionality

- **Services Management**:
  - Hotel services catalog
  - Multiple categories (Room Service, Spa, Laundry, Restaurant, Transportation)
  - Price management
  - Active/Inactive status

- **Staff Management**:
  - User roles (Admin, Manager, Receptionist, Staff)
  - Role-based access control
  - Staff directory

### Security Features
- JWT-based authentication
- Password hashing with bcrypt
- Role-based authorization
- Protected API routes

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB Atlas** - Cloud database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing

### Frontend
- **React** - UI library
- **React Router** - Navigation
- **Axios** - HTTP client
- **Tailwind CSS** - Styling
- **React Icons** - Icons
- **Recharts** - Data visualization
- **React Toastify** - Notifications
- **date-fns** - Date formatting

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
NODE_ENV=development
```

4. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## MongoDB Atlas Setup

1. Create a MongoDB Atlas account at https://www.mongodb.com/cloud/atlas
2. Create a new cluster
3. Create a database user with read/write permissions
4. Whitelist your IP address (or use 0.0.0.0/0 for development)
5. Get your connection string and add it to the `.env` file

## Default User Roles

The system supports four user roles:
- **Admin**: Full access to all features
- **Manager**: Access to most features except staff deletion
- **Receptionist**: Access to bookings, guests, and rooms
- **Staff**: Limited access to view information

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Rooms
- `GET /api/rooms` - Get all rooms
- `GET /api/rooms/:id` - Get single room
- `POST /api/rooms` - Create room (Admin/Manager)
- `PUT /api/rooms/:id` - Update room (Admin/Manager)
- `DELETE /api/rooms/:id` - Delete room (Admin)

### Bookings
- `GET /api/bookings` - Get all bookings
- `GET /api/bookings/:id` - Get single booking
- `POST /api/bookings` - Create booking
- `PUT /api/bookings/:id` - Update booking
- `POST /api/bookings/:id/checkin` - Check-in guest
- `POST /api/bookings/:id/checkout` - Check-out guest
- `POST /api/bookings/:id/cancel` - Cancel booking

### Guests
- `GET /api/guests` - Get all guests
- `GET /api/guests/:id` - Get single guest
- `POST /api/guests` - Create guest
- `PUT /api/guests/:id` - Update guest
- `DELETE /api/guests/:id` - Delete guest

### Services
- `GET /api/services` - Get all services
- `GET /api/services/:id` - Get single service
- `POST /api/services` - Create service (Admin/Manager)
- `PUT /api/services/:id` - Update service (Admin/Manager)
- `DELETE /api/services/:id` - Delete service (Admin)

### Staff
- `GET /api/staff` - Get all staff (Admin/Manager)
- `GET /api/staff/:id` - Get single staff (Admin/Manager)
- `PUT /api/staff/:id` - Update staff (Admin/Manager)
- `DELETE /api/staff/:id` - Delete staff (Admin)

### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics

## Usage

1. Register a new account or login with existing credentials
2. Navigate through different sections using the sidebar
3. Manage rooms, bookings, guests, and services
4. View real-time statistics on the dashboard
5. Perform check-ins and check-outs from the bookings page

## Project Structure

```
hotel-management/
├── backend/
│   ├── models/          # Mongoose models
│   ├── routes/          # API routes
│   ├── middleware/      # Authentication middleware
│   ├── server.js        # Entry point
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/       # Page components
│   │   ├── context/     # Context providers
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── README.md
```

## Contributing

This is an MVP (Minimum Viable Product) project. Feel free to extend it with additional features such as:
- Email notifications
- Payment gateway integration
- Advanced reporting
- Housekeeping management
- Inventory management
- Multi-language support

## License

ISC

## Support

For issues and questions, please create an issue in the repository.
