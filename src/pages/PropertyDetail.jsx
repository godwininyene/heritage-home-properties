import { useState } from 'react';
import { FiMapPin, FiSquare, FiChevronRight, FiChevronLeft } from 'react-icons/fi';
import { FaShower, FaBed, FaSwimmingPool, FaFilm, FaDumbbell } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { properties } from '../data';
import { useParams } from "react-router-dom";

const PropertyDetail = () => {
  const { id } = useParams();
  const property = properties.find(p => p.id === parseInt(id));
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!property) {
    return <div className="text-center py-20">Property not found</div>;
  }

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === property.images.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === 0 ? property.images.length - 1 : prevIndex - 1
    );
  };

  return (
    <div className="bg-white">
      {/* Property Image Gallery */}
      <div className="relative h-96 overflow-hidden">
        <img
          src={property.images[currentImageIndex]}
          alt={`${property.title} - Image ${currentImageIndex + 1}`}
          className="w-full h-full object-cover transition-opacity duration-300"
        />
        
        {/* Navigation Arrows */}
        <button 
          onClick={prevImage}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full shadow-md z-10"
          aria-label="Previous image"
        >
          <FiChevronLeft className="w-6 h-6" />
        </button>
        <button 
          onClick={nextImage}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full shadow-md z-10"
          aria-label="Next image"
        >
          <FiChevronRight className="w-6 h-6" />
        </button>
        
        {/* Image Counter */}
        <div className="absolute bottom-4 right-4 bg-black/50 text-white px-2 py-1 rounded text-sm z-10">
          {currentImageIndex + 1} / {property.images.length}
        </div>
        
        {/* Category Badge */}
        <div className="absolute bottom-4 left-4 z-10">
          <span className="bg-primary text-white text-sm font-bold px-3 py-1 rounded-full">
            {property.category}
          </span>
        </div>
      </div>

      {/* Thumbnail Gallery */}
      <div className="bg-gray-50 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-2 overflow-x-auto pb-2">
            {property.images.map((image, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`flex-shrink-0 w-20 h-16 rounded-md overflow-hidden border-2 transition-all ${currentImageIndex === index ? 'border-primary scale-105' : 'border-transparent hover:border-gray-300'}`}
                aria-label={`View image ${index + 1}`}
              >
                <img
                  src={image}
                  alt={`Thumbnail ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Property Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                {property.title}
              </h1>
              <div className="mt-4 flex items-center">
                <FiMapPin className="text-primary mr-1" />
                <span className="text-lg text-gray-600">{property.location}</span>
              </div>
            </motion.div>

            {/* Price */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="mt-6"
            >
              <span className="text-4xl font-bold text-primary">{property.price}</span>
            </motion.div>

            {/* Quick Facts */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4"
            >
              <div className="bg-gray-50 p-4 rounded-lg text-center">
                <FaBed className="mx-auto text-primary text-2xl" />
                <p className="mt-2 text-sm text-gray-600">Bedrooms</p>
                <p className="font-bold">{property.title.split(' ')[0]}</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg text-center">
                <FaShower className="mx-auto text-primary text-2xl" />
                <p className="mt-2 text-sm text-gray-600">Bathrooms</p>
                <p className="font-bold">2</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg text-center">
                <FiSquare className="mx-auto text-primary text-2xl" />
                <p className="mt-2 text-sm text-gray-600">Square Feet</p>
                <p className="font-bold">2,000</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg text-center">
                <FiMapPin className="mx-auto text-primary text-2xl" />
                <p className="mt-2 text-sm text-gray-600">Property Type</p>
                <p className="font-bold">Luxury Home</p>
              </div>
            </motion.div>

            {/* Description */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="mt-12"
            >
              <h2 className="text-2xl font-bold text-gray-900">Property Description</h2>
              <p className="mt-4 text-gray-600 leading-relaxed">{property.description}</p>
            </motion.div>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="mt-12"
            >
              <h2 className="text-2xl font-bold text-gray-900">Features</h2>
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {property.features.map((feature, index) => (
                  <div key={index} className="flex items-start">
                    <FiChevronRight className="text-primary mt-1 mr-2 flex-shrink-0" />
                    <span className="text-gray-600">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="bg-gray-50 p-8 rounded-xl sticky top-8"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-6">Request Information</h3>
              <form className="space-y-4">
                <div>
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="Email Address"
                    className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
                <div>
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <textarea
                    placeholder="Your Message"
                    rows="4"
                    className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
                  ></textarea>
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full bg-primary hover:bg-primary-dark text-white py-3 px-6 rounded-md font-medium transition-colors"
                >
                  Contact Agent
                </motion.button>
              </form>

              <div className="mt-8 pt-6 border-t border-gray-200">
                <h4 className="font-bold text-gray-900 mb-4">Property Highlights</h4>
                <div className="space-y-3">
                  {property.features.filter(f => 
                    f.includes('pool') || 
                    f.includes('gym') || 
                    f.includes('cinema')
                  ).map((feature, index) => (
                    <div key={index} className="flex items-center">
                      {feature.includes('pool') && <FaSwimmingPool className="text-primary mr-2" />}
                      {feature.includes('gym') && <FaDumbbell className="text-primary mr-2" />}
                      {feature.includes('cinema') && <FaFilm className="text-primary mr-2" />}
                      <span className="text-gray-600">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Similar Properties */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Similar Properties</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.filter(p => p.id !== property.id).slice(0, 3).map(p => (
              <motion.div
                key={p.id}
                whileHover={{ y: -5 }}
                className="bg-white rounded-lg shadow-md overflow-hidden"
              >
                <a href={`/properties/${p.id}`} className="block">
                  <img
                    src={p.coverImage}
                    alt={p.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900">{p.title}</h3>
                    <p className="mt-2 text-gray-600">{p.location}</p>
                    <p className="mt-2 text-lg font-semibold text-primary">{p.price}</p>
                  </div>
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetail;