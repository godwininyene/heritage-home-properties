import { useState, useRef } from 'react';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import logo from './../assets/images/logo.jpeg';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState(null);
  const newsletterRef = useRef(null);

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
        setEmail('');
        
        // Auto-scroll to show the success message
        setTimeout(() => {
          newsletterRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 100);

        setTimeout(() => setIsSuccess(false), 5000);
      } else {
        throw new Error('Subscription failed. Please try again later.');
      }
    } catch (err) {
      setError(err.message);
      setTimeout(() => {
        newsletterRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 100);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <Link to="/" className="flex items-center">
              <img 
                src={logo} 
                alt="Heritage Home Properties" 
                className="h-12 w-auto rounded-full mr-3"
              />
              <span className="text-2xl font-bold">Heritage Home Properties</span>
            </Link>
            <p className="text-gray-400">
              Connecting families with their dream homes since 2008. Trusted real estate experts serving the community with integrity.
            </p>
            <div className="flex space-x-4">
              <motion.a 
                whileHover={{ y: -3 }}
                href="https://facebook.com" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-primary transition-colors"
              >
                <FaFacebook className="h-6 w-6" />
              </motion.a>
              <motion.a 
                whileHover={{ y: -3 }}
                href="https://twitter.com" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-primary transition-colors"
              >
                <FaTwitter className="h-6 w-6" />
              </motion.a>
              <motion.a 
                whileHover={{ y: -3 }}
                href="https://instagram.com" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-primary transition-colors"
              >
                <FaInstagram className="h-6 w-6" />
              </motion.a>
              <motion.a 
                whileHover={{ y: -3 }}
                href="https://linkedin.com" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-primary transition-colors"
              >
                <FaLinkedin className="h-6 w-6" />
              </motion.a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-4"
          >
            <h3 className="text-lg font-bold">Quick Links</h3>
            <ul className="space-y-2">
              {[
                { path: '/properties', name: 'Featured Properties' },
                { path: '/services', name: 'Our Services' },
                { path: '/team', name: 'Meet the Team' },
                { path: '/valuation', name: 'Home Valuation' },
                { path: '/testimonials', name: 'Testimonials' },
                { path: '/contact', name: 'Contact Us' }
              ].map((link, index) => (
                <li key={index}>
                  <motion.div
                    whileHover={{ x: 5 }}
                    className="flex items-center"
                  >
                    <span className="w-2 h-2 bg-primary rounded-full mr-2"></span>
                    <Link 
                      to={link.path}
                      className="text-gray-400 hover:text-primary transition-colors"
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-4"
          >
            <h3 className="text-lg font-bold">Our Services</h3>
            <ul className="space-y-2">
              {[
                { path: '/buying', name: 'Home Buying' },
                { path: '/selling', name: 'Home Selling' },
                { path: '/valuation', name: 'Property Valuation' },
                { path: '/investment', name: 'Investment Consulting' },
                { path: '/relocation', name: 'Relocation Services' },
                { path: '/management', name: 'Property Management' }
              ].map((service, index) => (
                <li key={index}>
                  <motion.div
                    whileHover={{ x: 5 }}
                    className="flex items-center"
                  >
                    <span className="w-2 h-2 bg-primary rounded-full mr-2"></span>
                    <Link 
                      to={service.path}
                      className="text-gray-400 hover:text-primary transition-colors"
                    >
                      {service.name}
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="space-y-4"
          >
            <h3 className="text-lg font-bold">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-start">
                <FaMapMarkerAlt className="text-primary mt-1 mr-3 flex-shrink-0" />
                <p className="text-gray-400">The Bronx, NY</p>
              </div>
              <div className="flex items-center">
                <FaPhone className="text-primary mr-3" />
                <a href="tel:+1515-512-7585" className="text-gray-400 hover:text-primary transition-colors">+1 515-512-7585</a>
              </div>
              <div className="flex items-start">
                <FaEnvelope className="text-primary mr-3" />
                <div className="min-w-0">
                  <a href="mailto:heritagehomesproperties445@gmail.com" className="text-gray-400 hover:text-primary transition-colors break-words">heritagehomesproperties445@gmail.com</a>
                </div>
               
              </div>
              <div className="flex items-center">
                <FaClock className="text-primary mr-3" />
                <p className="text-gray-400">Mon-Fri: 9AM-6PM<br />Sat: 10AM-4PM</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Newsletter */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-12 p-8 bg-primary/10 rounded-xl"
          ref={newsletterRef}
        >
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl font-bold mb-4">Get Real Estate Updates</h3>
            <p className="text-gray-400 mb-6">Sign up for market trends, new listings, and expert advice</p>
            
            {/* Response Messages */}
            <div className="mb-6">
              <AnimatePresence>
                {isSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="p-4 bg-green-50 text-green-700 rounded-lg flex items-start justify-center"
                  >
                    <FaCheckCircle className="text-green-500 text-xl mr-3 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold">Subscribed Successfully!</h4>
                      <p className="text-sm mt-1">Thank you for joining our newsletter.</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="p-4 bg-red-50 text-red-700 rounded-lg flex items-start justify-center"
                >
                  <FaExclamationCircle className="text-red-500 text-xl mr-3 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold">Subscription Error</h4>
                    <p className="text-sm mt-1">{error}</p>
                  </div>
                </motion.div>
              )}
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-grow px-4 py-3 rounded-md bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-primary"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isSubmitting}
              />
              <motion.button
                whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                type="submit"
                className="cursor-pointer px-6 py-3 bg-primary hover:bg-primary-dark rounded-md font-medium transition-colors flex items-center justify-center"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Subscribing...
                  </>
                ) : (
                  'Subscribe'
                )}
              </motion.button>
            </form>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            &copy; {currentYear} Heritage Home Properties. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <Link to="/" className="text-gray-500 hover:text-primary transition-colors text-sm">Privacy Policy</Link>
            <Link to="/" className="text-gray-500 hover:text-primary transition-colors text-sm">Terms of Service</Link>
            <Link to="/" className="text-gray-500 hover:text-primary transition-colors text-sm">Licensing</Link>
            <Link to="/" className="text-gray-500 hover:text-primary transition-colors text-sm">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;