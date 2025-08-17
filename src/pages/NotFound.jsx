import { motion } from 'framer-motion';
import { FiHome, FiSearch, FiArrowRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import logo from './../assets/images/logo.jpeg'

const NotFound = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-3xl mx-auto"
      >
        {/* Error Code */}
        <motion.h1 
          initial={{ y: -20 }}
          animate={{ y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-9xl font-bold text-primary mb-4"
        >
          404
        </motion.h1>
        
        {/* Message */}
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-3xl font-bold text-gray-900 mb-6"
        >
          Page Not Found
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto"
        >
          The page you're looking for doesn't exist or has been moved. Here are some helpful links instead:
        </motion.p>
        
        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col sm:flex-row justify-center gap-4"
        >
          <Link
            to="/"
            className="flex items-center justify-center px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary-dark transition-colors"
          >
            <FiHome className="mr-2" />
            Return Home
          </Link>
          
          <Link
            to="/properties"
            className="flex items-center justify-center px-6 py-3 border border-gray-300 bg-white text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
          >
            <FiSearch className="mr-2" />
            Browse Properties
            <FiArrowRight className="ml-2" />
          </Link>
        </motion.div>
        
        {/* Optional Search */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-12 max-w-md mx-auto"
        >
          <p className="text-gray-500 mb-4">Or try searching:</p>
          <div className="relative">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search our site..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
            />
          </div>
        </motion.div>
      </motion.div>
      
      {/* Branding */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="mt-16 text-center"
      >
        <Link to="/" className="inline-flex items-center">
          <img 
            src={logo}
            alt="Heritage Home Properties" 
            className="h-10 w-auto"
          />
          <span className="ml-3 text-xl font-bold text-gray-900">Heritage Home Properties</span>
        </Link>
      </motion.div>
    </div>
  );
};

export default NotFound;