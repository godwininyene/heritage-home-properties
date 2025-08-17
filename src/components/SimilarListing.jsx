import { motion } from 'framer-motion';
import { properties } from '../data';
const SimilarListing = ({ currentPropertyId }) => {
  const similarProperties = properties.filter(p => p.id !== currentPropertyId).slice(0, 3);
  
  return (
    <div className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Similar Properties</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {similarProperties.map(property => (
            <motion.div
              key={property.id}
              whileHover={{ y: -5 }}
              className="bg-white rounded-lg shadow-md overflow-hidden"
            >
              <a href={`/properties/${property.id}`} className="block">
                <img
                  src={property.coverImage}
                  alt={property.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900">{property.title}</h3>
                  <p className="mt-2 text-gray-600">{property.location}</p>
                  <p className="mt-2 text-lg font-semibold text-primary">{property.price}</p>
                </div>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SimilarListing;