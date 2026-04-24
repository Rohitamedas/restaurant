# Quick Reference - Indian Hotel Management System

## Room Types & Suggested Pricing

| Room Type | Price Range (₹/night) | Capacity | Best For |
|-----------|----------------------|----------|----------|
| Standard AC | 1,500 - 2,500 | 2 | Budget travelers |
| Deluxe AC | 2,500 - 4,000 | 2-3 | Business travelers |
| Super Deluxe | 4,000 - 6,500 | 2-3 | Premium guests |
| Executive Suite | 6,500 - 10,000 | 3-4 | Business executives |
| Presidential Suite | 10,000 - 25,000 | 4-6 | VIP guests |
| Family Room | 3,500 - 6,000 | 4-5 | Families |

## Common Amenities by Room Type

### Standard AC
AC, WiFi, TV, Geyser, Room Service, Complimentary Breakfast

### Deluxe AC
AC, WiFi, Premium TV, Geyser, Mini Fridge, Room Service, Complimentary Breakfast, Tea/Coffee Maker

### Super Deluxe
AC, High-Speed WiFi, Smart TV, Premium Bathroom, Mini Bar, Room Service, Complimentary Breakfast, Work Desk

### Executive Suite
AC, High-Speed WiFi, Smart TV, Separate Living Area, Bathtub, Mini Bar, 24/7 Room Service, Complimentary Meals

### Presidential Suite
Central AC, High-Speed WiFi, Multiple TVs, Master Bedroom, Living Room, Jacuzzi, Butler Service, All Meals

## Service Pricing Quick Guide

| Service | Price Range (₹) |
|---------|----------------|
| Breakfast | 200 - 500 |
| Lunch/Dinner | 300 - 800 |
| Laundry (per item) | 30 - 150 |
| Body Massage | 1,500 - 3,000 |
| Airport Transfer | 500 - 1,500 |
| Extra Bed | 500 - 1,000 |

## Sample Room Setup (25-Room Hotel)

### Ground Floor (Rooms 001-005)
- 001-003: Standard AC @ ₹2,000
- 004-005: Deluxe AC @ ₹3,000

### First Floor (Rooms 101-110)
- 101-106: Deluxe AC @ ₹3,200
- 107-109: Super Deluxe @ ₹5,000
- 110: Family Room @ ₹4,500

### Second Floor (Rooms 201-210)
- 201-205: Super Deluxe @ ₹5,500
- 206-208: Executive Suite @ ₹8,000
- 209-210: Family Room @ ₹5,000

### Third Floor (Rooms 301-302)
- 301: Executive Suite @ ₹9,000
- 302: Presidential Suite @ ₹15,000

## GST Rates

- Rooms < ₹7,500: **12% GST**
- Rooms ≥ ₹7,500: **18% GST**
- Services: **18% GST**

## Seasonal Pricing Adjustments

| Season | Adjustment |
|--------|-----------|
| Peak (Oct-Mar) | +30% to +50% |
| Festivals | +50% to +100% |
| Off-Season (Monsoon) | -20% to -30% |
| Weekends | +20% to +30% |

## Common Service Categories

1. **Room Service** - Food & beverages delivered to room
2. **Laundry** - Washing, ironing, dry cleaning
3. **Spa** - Massage, facial, beauty treatments
4. **Restaurant** - Dining services
5. **Transportation** - Airport pickup, local tours
6. **Other** - Conference room, extra bed, etc.

## Quick Commands

### Start Backend
```bash
cd d:\mern\backend
npm run dev
```

### Start Frontend
```bash
cd d:\mern\frontend
npm start
```

### Access Application
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## User Roles

| Role | Permissions |
|------|------------|
| Admin | Full access - all features |
| Manager | Manage rooms, bookings, guests, services, view staff |
| Receptionist | Manage bookings, guests, view rooms |
| Staff | View-only access |

## Booking Status Flow

1. **Confirmed** → Guest has reservation
2. **CheckedIn** → Guest has arrived
3. **CheckedOut** → Guest has left
4. **Cancelled** → Booking cancelled
5. **NoShow** → Guest didn't arrive

## Payment Status

- **Pending** - No payment received
- **Partial** - Some amount paid
- **Paid** - Full amount paid
- **Refunded** - Amount returned

## Room Status

- **Available** - Ready for booking
- **Occupied** - Guest checked in
- **Maintenance** - Under repair
- **Reserved** - Booking confirmed

---

**For detailed information, see:**
- INDIAN_HOTEL_PRICING_GUIDE.md
- CUSTOMIZATION_SUMMARY.md
- SETUP_GUIDE.md
