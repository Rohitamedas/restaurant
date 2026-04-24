import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi';
import { AuthContext } from '../context/AuthContext';
import ServiceModal from '../components/ServiceModal';

const Services = () => {
  const [services, setServices] = useState([]);
  const [filteredServices, setFilteredServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [categoryFilter, setCategoryFilter] = useState('');
  const { user } = useContext(AuthContext);

  useEffect(() => {
    fetchServices();
  }, []);

  useEffect(() => {
    filterServices();
  }, [services, categoryFilter]);

  const fetchServices = async () => {
    try {
      const response = await axios.get('/api/services');
      setServices(response.data.data);
    } catch (error) {
      toast.error('Failed to fetch services');
    } finally {
      setLoading(false);
    }
  };

  const filterServices = () => {
    if (categoryFilter) {
      setFilteredServices(services.filter(s => s.category === categoryFilter));
    } else {
      setFilteredServices(services);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this service?')) {
      try {
        await axios.delete(`/api/services/${id}`);
        toast.success('Service deleted successfully');
        fetchServices();
      } catch (error) {
        toast.error('Failed to delete service');
      }
    }
  };

  const canModify = ['admin', 'manager'].includes(user?.role);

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
        <h1 className="text-3xl font-bold text-gray-800">Services Management</h1>
        {canModify && (
          <button
            onClick={() => {
              setSelectedService(null);
              setShowModal(true);
            }}
            className="bg-primary-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-primary-700 transition-colors"
          >
            <FiPlus /> <span>Add Service</span>
          </button>
        )}
      </div>

      {/* Filter */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex items-center space-x-4">
          <label className="text-sm font-medium text-gray-700">Filter by Category:</label>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="">All Categories</option>
            <option value="Room Service">Room Service</option>
            <option value="Spa">Spa</option>
            <option value="Laundry">Laundry</option>
            <option value="Restaurant">Restaurant</option>
            <option value="Transportation">Transportation</option>
            <option value="Other">Other</option>
          </select>
          <span className="text-sm text-gray-600">Total: {filteredServices.length} services</span>
        </div>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredServices.map((service) => (
          <div key={service._id} className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-bold text-gray-800">{service.name}</h3>
                <span className="inline-block mt-1 px-3 py-1 bg-primary-100 text-primary-800 text-xs font-medium rounded-full">
                  {service.category}
                </span>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-primary-600">₹{service.price}</p>
                {!service.isActive && (
                  <span className="text-xs text-red-600">Inactive</span>
                )}
              </div>
            </div>

            {service.description && (
              <p className="text-sm text-gray-600 mb-4">{service.description}</p>
            )}

            {canModify && (
              <div className="flex space-x-2 pt-4 border-t">
                <button
                  onClick={() => {
                    setSelectedService(service);
                    setShowModal(true);
                  }}
                  className="flex-1 bg-primary-50 text-primary-600 px-3 py-2 rounded-lg hover:bg-primary-100 transition-colors flex items-center justify-center space-x-1"
                >
                  <FiEdit2 size={16} /> <span>Edit</span>
                </button>
                <button
                  onClick={() => handleDelete(service._id)}
                  className="flex-1 bg-red-50 text-red-600 px-3 py-2 rounded-lg hover:bg-red-100 transition-colors flex items-center justify-center space-x-1"
                >
                  <FiTrash2 size={16} /> <span>Delete</span>
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {filteredServices.length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl shadow-md">
          <p className="text-gray-500">No services found</p>
        </div>
      )}

      {showModal && (
        <ServiceModal
          service={selectedService}
          onClose={() => {
            setShowModal(false);
            setSelectedService(null);
          }}
          onSuccess={() => {
            fetchServices();
            setShowModal(false);
            setSelectedService(null);
          }}
        />
      )}
    </div>
  );
};

export default Services;
