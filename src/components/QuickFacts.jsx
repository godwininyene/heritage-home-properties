import { motion } from 'framer-motion';
import { FaBed, FaShower } from 'react-icons/fa';
import { FiSquare, FiMapPin } from 'react-icons/fi';

const QuickFacts = ({ bedrooms, bathrooms, sqft, type }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.3, duration: 0.5 }}
      className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4"
    >
      <div className="bg-gray-50 p-4 rounded-lg text-center">
        <FaBed className="mx-auto text-primary text-2xl" />
        <p className="mt-2 text-sm text-gray-600">Bedrooms</p>
        <p className="font-bold">{bedrooms}</p>
      </div>
      <div className="bg-gray-50 p-4 rounded-lg text-center">
        <FaShower className="mx-auto text-primary text-2xl" />
        <p className="mt-2 text-sm text-gray-600">Bathrooms</p>
        <p className="font-bold">{bathrooms}</p>
      </div>
      <div className="bg-gray-50 p-4 rounded-lg text-center">
        <FiSquare className="mx-auto text-primary text-2xl" />
        <p className="mt-2 text-sm text-gray-600">Square Feet</p>
        <p className="font-bold">{sqft}</p>
      </div>
      <div className="bg-gray-50 p-4 rounded-lg text-center">
        <FiMapPin className="mx-auto text-primary text-2xl" />
        <p className="mt-2 text-sm text-gray-600">Property Type</p>
        <p className="font-bold">{type}</p>
      </div>
    </motion.div>
  );
};

export default QuickFacts;