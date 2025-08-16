import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();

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
            <div className="flex items-center">
              <img 
                src="/logo.png" 
                alt="Heritage Home Properties" 
                className="h-12 w-auto rounded-full mr-3"
              />
              <span className="text-2xl font-bold">Heritage Home Properties</span>
            </div>
            <p className="text-gray-400">
              Connecting families with their dream homes since 2008. Trusted real estate experts serving the community with integrity.
            </p>
            <div className="flex space-x-4">
              <motion.a 
                whileHover={{ y: -3 }}
                href="#" 
                className="text-gray-400 hover:text-primary transition-colors"
              >
                <FaFacebook className="h-6 w-6" />
              </motion.a>
              <motion.a 
                whileHover={{ y: -3 }}
                href="#" 
                className="text-gray-400 hover:text-primary transition-colors"
              >
                <FaTwitter className="h-6 w-6" />
              </motion.a>
              <motion.a 
                whileHover={{ y: -3 }}
                href="#" 
                className="text-gray-400 hover:text-primary transition-colors"
              >
                <FaInstagram className="h-6 w-6" />
              </motion.a>
              <motion.a 
                whileHover={{ y: -3 }}
                href="#" 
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
                { name: 'Featured Properties', href: '#' },
                { name: 'Our Services', href: '#' },
                { name: 'Meet the Team', href: '#' },
                { name: 'Home Valuation', href: '#' },
                { name: 'Testimonials', href: '#' },
                { name: 'Contact Us', href: '#' }
              ].map((link, index) => (
                <li key={index}>
                  <motion.a
                    whileHover={{ x: 5 }}
                    href={link.href}
                    className="text-gray-400 hover:text-primary transition-colors flex items-center"
                  >
                    <span className="w-2 h-2 bg-primary rounded-full mr-2"></span>
                    {link.name}
                  </motion.a>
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
                'Home Buying',
                'Home Selling',
                'Property Valuation',
                'Investment Consulting',
                'Relocation Services',
                'Property Management'
              ].map((service, index) => (
                <li key={index}>
                  <motion.a
                    whileHover={{ x: 5 }}
                    href="#"
                    className="text-gray-400 hover:text-primary transition-colors flex items-center"
                  >
                    <span className="w-2 h-2 bg-primary rounded-full mr-2"></span>
                    {service}
                  </motion.a>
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
                <p className="text-gray-400">123 Real Estate Ave, Suite 100<br />Austin, TX 78701</p>
              </div>
              <div className="flex items-center">
                <FaPhone className="text-primary mr-3" />
                <a href="tel:+15125551234" className="text-gray-400 hover:text-primary transition-colors">(512) 555-1234</a>
              </div>
              <div className="flex items-center">
                <FaEnvelope className="text-primary mr-3" />
                <a href="mailto:info@heritagehome.com" className="text-gray-400 hover:text-primary transition-colors">info@heritagehome.com</a>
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
        >
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl font-bold mb-4">Get Real Estate Updates</h3>
            <p className="text-gray-400 mb-6">Sign up for market trends, new listings, and expert advice</p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-grow px-4 py-3 rounded-md bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="px-6 py-3 bg-primary hover:bg-primary-dark rounded-md font-medium transition-colors"
              >
                Subscribe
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
            <a href="#" className="text-gray-500 hover:text-primary transition-colors text-sm">Privacy Policy</a>
            <a href="#" className="text-gray-500 hover:text-primary transition-colors text-sm">Terms of Service</a>
            <a href="#" className="text-gray-500 hover:text-primary transition-colors text-sm">Licensing</a>
            <a href="#" className="text-gray-500 hover:text-primary transition-colors text-sm">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;