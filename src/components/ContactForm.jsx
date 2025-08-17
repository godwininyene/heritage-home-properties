import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSwimmingPool, FaDumbbell, FaFilm, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';

const ContactForm = ({ features }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState(null);
  const formRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    setIsSuccess(false);

    try {
      // Simulate API call with a delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Simulate random success/failure for demonstration
      const isSuccessful = Math.random() > 0.2; // 80% success rate
      
      if (isSuccessful) {
        setIsSuccess(true);
        setFormData({
          name: '',
          email: '',
          phone: '',
          message: ''
        });
        
        // Auto-scroll to show the success message
        setTimeout(() => {
          formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);

        setTimeout(() => setIsSuccess(false), 5000);
      } else {
        throw new Error('Failed to submit form. Please try again later.');
      }
    } catch (err) {
      setError(err.message);
      setTimeout(() => {
        formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.6, duration: 0.5 }}
      className="bg-gray-50 p-8 rounded-xl sticky top-8"
      ref={formRef}
    >
      <h3 className="text-xl font-bold text-gray-900 mb-6">Request Information</h3>
      
      {/* Response Messages Container - Placed right below the title */}
      <div className="mb-6 min-h-[80px]">
        <AnimatePresence>
          {isSuccess && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="p-4 bg-green-50 text-green-700 rounded-lg flex items-start"
            >
              <FaCheckCircle className="text-green-500 text-xl mr-3 mt-0.5 flex-shrink-0" />
              <div>
                <h4 className="font-bold">Message Sent Successfully!</h4>
                <p className="text-sm mt-1">Our agent will contact you shortly.</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="p-4 bg-red-50 text-red-700 rounded-lg flex items-start"
          >
            <FaExclamationCircle className="text-red-500 text-xl mr-3 mt-0.5 flex-shrink-0" />
            <div>
              <h4 className="font-bold">Submission Error</h4>
              <p className="text-sm mt-1">{error}</p>
            </div>
          </motion.div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Form fields remain the same as before */}
        <div>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
            required
            value={formData.name}
            onChange={handleChange}
            disabled={isSubmitting}
          />
        </div>
        <div>
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
            required
            value={formData.email}
            onChange={handleChange}
            disabled={isSubmitting}
          />
        </div>
        <div>
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
            value={formData.phone}
            onChange={handleChange}
            disabled={isSubmitting}
          />
        </div>
        <div>
          <textarea
            name="message"
            placeholder="Your Message"
            rows="4"
            className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
            value={formData.message}
            onChange={handleChange}
            disabled={isSubmitting}
          ></textarea>
        </div>
        <motion.button
          whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
          whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
          type="submit"
          className="w-full bg-primary hover:bg-primary-dark text-white py-3 px-6 rounded-md font-medium transition-colors flex justify-center items-center"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Sending...
            </>
          ) : (
            'Contact Agent'
          )}
        </motion.button>
      </form>

      <div className="mt-8 pt-6 border-t border-gray-200">
        <h4 className="font-bold text-gray-900 mb-4">Property Highlights</h4>
        <div className="space-y-3">
          {features.filter(f => 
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
  );
};

export default ContactForm;