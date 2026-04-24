import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FiPlus, FiEdit2, FiTrash2, FiSearch, FiStar } from 'react-icons/fi';
import GuestModal from '../components/GuestModal';

const Guests = () => {
  const [guests, setGuests] = useState([]);
  const [filteredGuests, setFilteredGuests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedGuest, setSelectedGuest] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchGuests();
  }, []);

  useEffect(() => {
    filterGuests();
  }, [guests, searchTerm]);

  const fetchGuests = async () => {
    try {
      const response = await axios.get('/api/guests');
      setGuests(response.data.data);
    } catch (error) {
      toast.error('Failed to fetch guests');
    } finally {
      setLoading(false);
    }
  };

  const filterGuests = () => {
    if (searchTerm) {
      const filtered = guests.filter(guest => 
        `${guest.firstName} ${guest.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
        guest.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        guest.phone.includes(searchTerm)
      );
      setFilteredGuests(filtered);
    } else {
      setFilteredGuests(guests);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this guest?')) {
      try {
        await axios.delete(`/api/guests/${id}`);
        toast.success('Guest deleted successfully');
        fetchGuests();
      } catch (error) {
        toast.error('Failed to delete guest');
      }
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Guests Management</h1>
        <button
          onClick={() => {
            setSelectedGuest(null);
            setShowModal(true);
          }}
          className="bg-primary-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-primary-700 transition-colors"
        >
          <FiPlus /> <span>Add Guest</span>
        </button>
      </div>

      {/* Search */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="relative">
          <FiSearch className="absolute left-3 top-3 text-gray-400" />
          <input
            type="text"
            placeholder="Search guests by name, email, or phone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Guests Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredGuests.map((guest) => (
          <div key={guest._id} className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                  <span className="text-xl font-semibold text-primary-600">
                    {guest.firstName.charAt(0)}{guest.lastName.charAt(0)}
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">
                    {guest.firstName} {guest.lastName}
                  </h3>
                  {guest.vipStatus && (
                    <span className="inline-flex items-center text-xs text-yellow-600">
                      <FiStar className="mr-1" /> VIP Guest
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center text-sm text-gray-600">
                <span className="font-medium w-24">Email:</span>
                <span className="truncate">{guest.email}</span>
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <span className="font-medium w-24">Phone:</span>
                <span>{guest.phone}</span>
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <span className="font-medium w-24">ID Type:</span>
                <span>{guest.idType}</span>
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <span className="font-medium w-24">Nationality:</span>
                <span>{guest.nationality}</span>
              </div>
            </div>

            {guest.address && (
              <div className="mb-4 text-sm text-gray-600">
                <span className="font-medium">Address:</span>
                <p className="mt-1">
                  {guest.address.city}, {guest.address.country}
                </p>
              </div>
            )}

            <div className="flex space-x-2 pt-4 border-t">
              <button
                onClick={() => {
                  setSelectedGuest(guest);
                  setShowModal(true);
                }}
                className="flex-1 bg-primary-50 text-primary-600 px-3 py-2 rounded-lg hover:bg-primary-100 transition-colors flex items-center justify-center space-x-1"
              >
                <FiEdit2 size={16} /> <span>Edit</span>
              </button>
              <button
                onClick={() => handleDelete(guest._id)}
                className="flex-1 bg-red-50 text-red-600 px-3 py-2 rounded-lg hover:bg-red-100 transition-colors flex items-center justify-center space-x-1"
              >
                <FiTrash2 size={16} /> <span>Delete</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredGuests.length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl shadow-md">
          <p className="text-gray-500">No guests found</p>
        </div>
      )}

      {showModal && (
        <GuestModal
          guest={selectedGuest}
          onClose={() => {
            setShowModal(false);
            setSelectedGuest(null);
          }}
          onSuccess={() => {
            fetchGuests();
            setShowModal(false);
            setSelectedGuest(null);
          }}
        />
      )}
    </div>
  );
};

export default Guests;
