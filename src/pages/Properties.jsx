import { useState } from 'react';
import { FiSearch, FiMapPin, FiSquare, FiFilter, FiChevronDown } from 'react-icons/fi';
import { FaBed, FaShower, FaHeart } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { properties } from '../data';
import { useNavigate, Link } from 'react-router-dom';

const Properties = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    bedrooms: '',
    priceRange: '',
    propertyType: ''
  });
  const [sortOption, setSortOption] = useState('newest');
  const [showFilters, setShowFilters] = useState(false);

  // Filter and sort properties
  const filteredProperties = properties
    .filter(property => {
      const matchesSearch = property.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          property.location.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesBedrooms = !filters.bedrooms || 
                            property.title.split(' ')[0] === filters.bedrooms;
      const matchesType = !filters.propertyType || 
                         property.category.toLowerCase().includes(filters.propertyType.toLowerCase());
      
      return matchesSearch && matchesBedrooms && matchesType;
    })
    .sort((a, b) => {
      if (sortOption === 'price-low') {
        return parseFloat(a.price.replace(/[^0-9.]/g, '')) - parseFloat(b.price.replace(/[^0-9.]/g, ''));
      } else if (sortOption === 'price-high') {
        return parseFloat(b.price.replace(/[^0-9.]/g, '')) - parseFloat(a.price.replace(/[^0-9.]/g, ''));
      } else {
        // Default: newest first (assuming higher IDs are newer)
        return b.id - a.id;
      }
    });

  const bedroomOptions = [...new Set(properties.map(p => p.title.split(' ')[0]))];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary to-primary-dark py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-extrabold sm:text-5xl mb-6"
          >
            Find Your Perfect Home
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl max-w-3xl mx-auto"
          >
            Browse our exclusive collection of luxury properties in prime locations
          </motion.p>
        </div>
      </div>

      {/* Search and Filter Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-lg shadow-lg p-6"
        >
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <div className="relative flex-grow">
              <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search by location or property name..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-4 py-3 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
              >
                <FiFilter />
                <span>Filters</span>
                <FiChevronDown className={`transition-transform ${showFilters ? 'rotate-180' : ''}`} />
              </button>
              
              <div className="relative">
                <select
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value)}
                  className="appearance-none pl-4 pr-10 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white"
                >
                  <option value="newest">Newest First</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
                <FiChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Expanded Filters */}
          {showFilters && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-6 pt-6 border-t border-gray-200 grid grid-cols-1 sm:grid-cols-3 gap-6"
            >
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Bedrooms</label>
                <select
                  value={filters.bedrooms}
                  onChange={(e) => setFilters({...filters, bedrooms: e.target.value})}
                  className="w-full pl-4 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">Any</option>
                  {bedroomOptions.map((bedrooms, index) => (
                    <option key={index} value={bedrooms}>{bedrooms}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Property Type</label>
                <select
                  value={filters.propertyType}
                  onChange={(e) => setFilters({...filters, propertyType: e.target.value})}
                  className="w-full pl-4 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">Any</option>
                  <option value="luxury">Luxury</option>
                  <option value="family">Family Home</option>
                  <option value="condo">Condo</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
                <select
                  value={filters.priceRange}
                  onChange={(e) => setFilters({...filters, priceRange: e.target.value})}
                  className="w-full pl-4 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">Any</option>
                  <option value="0-1000000">Under $1M</option>
                  <option value="1000000-2000000">$1M - $2M</option>
                  <option value="2000000-5000000">$2M - $5M</option>
                  <option value="5000000+">$5M+</option>
                </select>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* Properties Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900">
            {filteredProperties.length} {filteredProperties.length === 1 ? 'Property' : 'Properties'} Found
          </h2>
        </div>

        {filteredProperties.length === 0 ? (
          <div className="text-center py-20">
            <h3 className="text-xl font-medium text-gray-600">No properties match your search criteria</h3>
            <button 
              onClick={() => {
                setSearchTerm('');
                setFilters({
                  bedrooms: '',
                  priceRange: '',
                  propertyType: ''
                });
              }}
              className="mt-4 px-6 py-3 bg-primary hover:bg-primary-dark text-white rounded-lg transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProperties.map((property) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl"
              >
                <div 
                  className="relative h-64 cursor-pointer" 
                  onClick={() => navigate(`/properties/${property.id}`)}
                >
                  <img
                    src={property.coverImage}
                    alt={property.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">
                    {property.category}
                  </div>
                  <button className="absolute top-4 right-4 bg-white/90 hover:bg-white text-gray-800 p-2 rounded-full shadow-md">
                    <FaHeart className="text-red-500" />
                  </button>
                </div>
                
                <div className="p-6">
                  <div className="flex justify-between items-start">
                    <h3 
                      className="text-xl font-bold text-gray-900 cursor-pointer hover:text-primary transition-colors"
                      onClick={() => navigate(`/properties/${property.id}`)}
                    >
                      {property.title}
                    </h3>
                    <span className="text-lg font-semibold text-primary">{property.price}</span>
                  </div>
                  
                  <p className="mt-2 text-gray-600 flex items-center">
                    <FiMapPin className="mr-1 text-primary" /> {property.location}
                  </p>
                  
                  <div className="mt-4 flex justify-between border-t border-gray-100 pt-4">
                    <div className="flex items-center text-gray-600">
                      <FaBed className="mr-1 text-primary" />
                      <span>{property.title.split(' ')[0]}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <FaShower className="mr-1 text-primary" />
                      <span>2 Baths</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <FiSquare className="mr-1 text-primary" />
                      <span>2,000 sqft</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Call to Action */}
      <div className="bg-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Can't Find What You're Looking For?</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Our agents have access to exclusive listings not shown online. Let us know your requirements.
          </p>
          <Link to='/contact' className="px-8 py-4 bg-white text-primary rounded-lg font-bold hover:bg-gray-100 transition-colors">
            Contact Our Team
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Properties;