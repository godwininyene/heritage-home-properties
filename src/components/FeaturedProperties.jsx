import { FiMapPin, FiSquare } from 'react-icons/fi';
import { FaShower, FaBed } from 'react-icons/fa';
import { properties } from '../data';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const FeaturedProperties = () => {
  // Extract essential data for cards
  const featuredProperties = properties.slice(0, 3).map(property => ({
    id: property.id,
    title: property.title,
    price: property.price,
    location: property.location,
    beds: property.title.split(' ')[0], // Extract bedroom count from title
    baths: 2, // Assuming 2 baths based on your data
    sqft: 2000, // Placeholder - add this to your data if needed
    image: property.coverImage,
    category: property.category
  }));

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-3xl font-extrabold text-gray-900 sm:text-4xl"
          >
            Featured Properties
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mt-4 max-w-2xl text-xl text-gray-600 mx-auto"
          >
            Discover our handpicked selection of premium homes
          </motion.p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProperties.map((property) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl"
            >
              <Link to={`/properties/${property.id}`} >
                <a className="block">
                  {/* Property Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                      src={property.image}
                      alt={property.title}
                    />
                    <div className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">
                      {property.category}
                    </div>
                  </div>

                  {/* Property Info */}
                  <div className="p-6">
                    <div className="flex justify-between items-start">
                      <h3 className="text-xl font-bold text-gray-900">{property.title}</h3>
                      <span className="text-lg font-semibold text-primary">{property.price}</span>
                    </div>
                    <p className="mt-2 text-gray-600 flex items-center">
                      <FiMapPin className="mr-1 text-primary" /> {property.location}
                    </p>
                    
                    {/* Quick Facts */}
                    <div className="mt-4 flex justify-between border-t border-gray-100 pt-4">
                      <div className="flex items-center text-gray-600">
                        <FaBed className="mr-1 text-primary" />
                        <span>{property.beds}</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <FaShower className="mr-1 text-primary" />
                        <span>{property.baths} Baths</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <FiSquare className="mr-1 text-primary" />
                        <span>{property.sqft.toLocaleString()} sqft</span>
                      </div>
                    </div>
                  </div>
                </a>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <Link to="/properties" >
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-gray-800 hover:bg-gray-900 transition-colors"
            >
              Browse All Properties
              <svg className="ml-3 -mr-1 h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </motion.a>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedProperties;