import { motion } from 'framer-motion';
import { FiMapPin } from 'react-icons/fi';

const PropertyHeader = ({ title, location, price }) => {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
          {title}
        </h1>
        <div className="mt-4 flex items-center">
          <FiMapPin className="text-primary mr-1" />
          <span className="text-lg text-gray-600">{location}</span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="mt-6"
      >
        <span className="text-4xl font-bold text-primary">{price}</span>
      </motion.div>
    </>
  );
};

export default PropertyHeader;