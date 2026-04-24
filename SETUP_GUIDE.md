# Hotel Management System - Setup Guide

## Quick Start Guide

### Step 1: MongoDB Atlas Setup

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up or log in to your account
3. Create a new cluster (Free tier is sufficient for development)
4. Wait for the cluster to be created (takes 3-5 minutes)
5. Click "Connect" on your cluster
6. Add your current IP address to the IP Access List
7. Create a database user with username and password
8. Choose "Connect your application"
9. Copy the connection string (it looks like: `mongodb+srv://username:<password>@cluster.mongodb.net/`)
10. Replace `<password>` with your actual password

### Step 2: Backend Setup

1. Open terminal and navigate to the backend folder:
```bash
cd backend
```

2. Install all dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend folder with the following content:
```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/hotel-management?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_key_change_this_in_production
JWT_EXPIRE=7d
NODE_ENV=development
```

**Important**: Replace the `MONGODB_URI` with your actual MongoDB Atlas connection string!

4. Start the backend server:
```bash
npm run dev
```

You should see:
```
Server running on port 5000
MongoDB Connected Successfully
```

### Step 3: Frontend Setup

1. Open a NEW terminal window and navigate to the frontend folder:
```bash
cd frontend
```

2. Install all dependencies:
```bash
npm install
```

3. Start the frontend development server:
```bash
npm start
```

The application will automatically open in your browser at `http://localhost:3000`

### Step 4: First Time Usage

1. The login page will appear
2. Click "Don't have an account? Register"
3. Fill in the registration form:
   - Full Name: Your name
   - Phone: Your phone number
   - Role: Select "Admin" for full access
   - Email: Your email
   - Password: Choose a secure password
4. Click "Register"
5. You'll be automatically logged in and redirected to the dashboard

### Step 5: Add Sample Data

#### Add Rooms:
1. Click "Rooms" in the sidebar
2. Click "Add Room" button
3. Fill in room details:
   - Room Number: 101
   - Room Type: Deluxe
   - Floor: 1
   - Price: 150
   - Capacity: 2
   - Amenities: WiFi, TV, AC, Mini Bar
   - Status: Available
4. Click "Create Room"
5. Repeat to add more rooms

#### Add Guests:
1. Click "Guests" in the sidebar
2. Click "Add Guest" button
3. Fill in guest details
4. Click "Create Guest"

#### Create Bookings:
1. Click "Bookings" in the sidebar
2. Click "New Booking" button
3. Select a guest and room
4. Choose check-in and check-out dates
5. Enter number of guests and total amount
6. Click "Create Booking"

#### Add Services:
1. Click "Services" in the sidebar
2. Click "Add Service" button
3. Fill in service details
4. Click "Create Service"

## Troubleshooting

### Backend won't start
- Check if MongoDB connection string is correct in `.env`
- Ensure MongoDB Atlas cluster is running
- Check if port 5000 is not already in use

### Frontend won't start
- Make sure you ran `npm install` in the frontend folder
- Check if port 3000 is available
- Clear npm cache: `npm cache clean --force`

### Can't connect to backend
- Ensure backend server is running on port 5000
- Check browser console for errors
- Verify the proxy setting in `frontend/package.json` is set to `http://localhost:5000`

### MongoDB Connection Error
- Verify your IP address is whitelisted in MongoDB Atlas
- Check username and password in connection string
- Ensure you replaced `<password>` with actual password (no angle brackets)

## User Roles and Permissions

- **Admin**: Full access to all features
- **Manager**: Can manage rooms, bookings, guests, services, and view staff
- **Receptionist**: Can manage bookings, guests, and view rooms
- **Staff**: Limited view access

## Features Overview

### Dashboard
- Real-time statistics
- Occupancy rates
- Revenue tracking
- Recent bookings

### Room Management
- Add/Edit/Delete rooms
- Track room status
- Manage amenities
- Filter by type and status

### Booking Management
- Create reservations
- Check-in/Check-out
- Payment tracking
- Cancel bookings

### Guest Management
- Guest profiles
- VIP status
- Search functionality
- Address management

### Services Management
- Hotel services catalog
- Category-based organization
- Price management

### Staff Management
- User management
- Role assignment
- Access control

## Next Steps

1. Customize the room types and amenities to match your hotel
2. Set up proper pricing for rooms and services
3. Add more staff members with appropriate roles
4. Configure email notifications (future enhancement)
5. Set up payment gateway integration (future enhancement)

## Support

If you encounter any issues:
1. Check the console logs in both terminal windows
2. Verify all environment variables are set correctly
3. Ensure MongoDB Atlas is accessible
4. Check that all dependencies are installed

## Production Deployment

For production deployment:
1. Change `NODE_ENV` to `production` in `.env`
2. Use a strong `JWT_SECRET`
3. Set up proper MongoDB Atlas security
4. Configure CORS properly
5. Use environment-specific configuration
6. Set up SSL/TLS certificates
7. Use a process manager like PM2 for the backend

Enjoy using your Hotel Management System!
