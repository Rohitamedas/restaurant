import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FiHome, FiUsers, FiCalendar, FiDollarSign, FiTrendingUp } from 'react-icons/fi';
import { MdMeetingRoom } from 'react-icons/md';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { format } from 'date-fns';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await axios.get('/api/dashboard/stats');
      setStats(response.data.data);
    } catch (error) {
      toast.error('Failed to fetch dashboard statistics');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  const statCards = [
    { title: 'Total Rooms', value: stats?.totalRooms || 0, icon: MdMeetingRoom, color: 'bg-blue-500', change: null },
    { title: 'Available Rooms', value: stats?.availableRooms || 0, icon: FiHome, color: 'bg-green-500', change: null },
    { title: 'Occupied Rooms', value: stats?.occupiedRooms || 0, icon: FiUsers, color: 'bg-orange-500', change: null },
    { title: 'Active Bookings', value: stats?.activeBookings || 0, icon: FiCalendar, color: 'bg-purple-500', change: null },
    { title: 'Today Check-ins', value: stats?.todayCheckIns || 0, icon: FiTrendingUp, color: 'bg-indigo-500', change: null },
    { title: 'Today Check-outs', value: stats?.todayCheckOuts || 0, icon: FiTrendingUp, color: 'bg-pink-500', change: null },
    { title: 'Month Revenue', value: `₹${stats?.monthRevenue || 0}`, icon: FiDollarSign, color: 'bg-emerald-500', change: null },
    { title: 'Occupancy Rate', value: `${stats?.occupancyRate || 0}%`, icon: FiTrendingUp, color: 'bg-cyan-500', change: null },
  ];

  const roomData = [
    { name: 'Available', value: stats?.availableRooms || 0 },
    { name: 'Occupied', value: stats?.occupiedRooms || 0 },
    { name: 'Maintenance', value: (stats?.totalRooms || 0) - (stats?.availableRooms || 0) - (stats?.occupiedRooms || 0) },
  ];

  const COLORS = ['#10b981', '#f59e0b', '#ef4444'];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
        <div className="text-sm text-gray-600">
          {format(new Date(), 'EEEE, MMMM d, yyyy')}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="text-white" size={24} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Room Status Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={roomData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {roomData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Recent Bookings</h2>
          <div className="space-y-3">
            {stats?.recentBookings && stats.recentBookings.length > 0 ? (
              stats.recentBookings.map((booking) => (
                <div key={booking._id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-800">
                      {booking.guest?.firstName} {booking.guest?.lastName}
                    </p>
                    <p className="text-sm text-gray-600">
                      Room {booking.room?.roomNumber} - {booking.room?.roomType}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-800">{booking.bookingNumber}</p>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      booking.bookingStatus === 'Confirmed' ? 'bg-green-100 text-green-800' :
                      booking.bookingStatus === 'CheckedIn' ? 'bg-blue-100 text-blue-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {booking.bookingStatus}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-center py-8">No recent bookings</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
