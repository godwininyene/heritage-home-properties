import { motion } from 'framer-motion';
import { FiChevronRight } from 'react-icons/fi';

const PropertyDescription = ({ description, features }) => {
  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="mt-12"
      >
        <h2 className="text-2xl font-bold text-gray-900">Property Description</h2>
        <p className="mt-4 text-gray-600 leading-relaxed">{description}</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="mt-12"
      >
        <h2 className="text-2xl font-bold text-gray-900">Features</h2>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {features.map((feature, index) => (
            <div key={index} className="flex items-start">
              <FiChevronRight className="text-primary mt-1 mr-2 flex-shrink-0" />
              <span className="text-gray-600">{feature}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </>
  );
};

export default PropertyDescription;