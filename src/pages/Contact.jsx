import { motion, AnimatePresence } from 'framer-motion';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaWhatsapp, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';
import { useState, useRef, useEffect } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    propertyInterest: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState(null);
  const messageRef = useRef(null);
  const formContainerRef = useRef(null);

  const scrollToMessage = () => {
    // Calculate the position to scroll to (top of form minus some padding)
    const yOffset = -20;
    const y = formContainerRef.current.getBoundingClientRect().top + window.pageYOffset + yOffset;
    window.scrollTo({ top: y, behavior: 'smooth' });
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
          message: '',
          propertyInterest: ''
        });
        
        // Scroll to show the success message
        setTimeout(scrollToMessage, 100);

        setTimeout(() => setIsSuccess(false), 5000);
      } else {
        throw new Error('Failed to send message. Please try again later.');
      }
    } catch (err) {
      setError(err.message);
      setTimeout(scrollToMessage, 100);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary-dark to-primary py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-extrabold sm:text-5xl mb-6"
          >
            Connect With Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl max-w-3xl mx-auto"
          >
            Get in Touch with Heritage Homes Properties
            We're excited to hear from you! Whether you're looking to buy, sell, or rent a property,
            our team is here to help. You can reach us through the following channels:
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-6 text-lg max-w-3xl mx-auto"
          >
            We're committed to providing you with exceptional service and expertise in the real estate market. 
            Don't hesitate to reach out to us today.
          </motion.p>
        </div>
      </section>

      {/* Contact Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="bg-white rounded-xl shadow-lg overflow-hidden"
            ref={formContainerRef}
          >
            <div className="p-8 sm:p-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Send Us a Message</h2>
              
              {/* Response Messages */}
              <div ref={messageRef} className="mb-6">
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
                        <p className="text-sm mt-1">Our team will get back to you shortly.</p>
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

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                    disabled={isSubmitting}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      disabled={isSubmitting}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="propertyInterest" className="block text-sm font-medium text-gray-700 mb-1">
                    Property Interest (Optional)
                  </label>
                  <input
                    type="text"
                    id="propertyInterest"
                    name="propertyInterest"
                    value={formData.propertyInterest}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Property ID or Address"
                    disabled={isSubmitting}
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                    disabled={isSubmitting}
                  ></textarea>
                </div>

                <motion.button
                  whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                  type="submit"
                  className="cursor-pointer w-full bg-primary hover:bg-primary-dark text-white py-3 px-6 rounded-lg font-medium transition-colors flex items-center justify-center"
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
                    'Send Message'
                  )}
                </motion.button>
              </form>
            </div>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="p-8 sm:p-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h2>
                
                <div className="space-y-6">
                  {/* Headquarters */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Headquarters</h3>
                    <div className="flex items-start mb-4">
                      <div className="flex-shrink-0 bg-primary/10 p-3 rounded-lg">
                        <FaMapMarkerAlt className="h-6 w-6 text-primary" />
                      </div>
                      <div className="ml-4">
                        <p className="text-gray-600">The Bronx, NY</p>
                      </div>
                    </div>

                    <div className="flex items-start mb-4">
                      <div className="flex-shrink-0 bg-primary/10 p-3 rounded-lg">
                        <FaWhatsapp className="h-6 w-6 text-primary" />
                      </div>
                      <div className="ml-4">
                        <p className="text-gray-600">
                          <a href="https://wa.me/16722867793" className="hover:text-primary transition-colors">
                            +1 672-286-7793 (WhatsApp)
                          </a>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start mb-4">
                      <div className="flex-shrink-0 bg-primary/10 p-3 rounded-lg">
                        <FaPhone className="h-6 w-6 text-primary" />
                      </div>
                      <div className="ml-4">
                        <p className="text-gray-600">
                          <a href="tel:+15155127585" className="hover:text-primary transition-colors">
                            +1 515-512-7585 (Phone/Text)
                          </a>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start mb-4">
                      <div className="flex-shrink-0 bg-primary/10 p-3 rounded-lg">
                        <FaEnvelope className="h-6 w-6 text-primary" />
                      </div>
                      <div className="ml-4">
                        <p className="text-gray-600">
                          <a href="mailto:heritagehomesproperties445@gmail.com" className="hover:text-primary transition-colors">
                            heritagehomesproperties445@gmail.com
                          </a>
                        </p>
                        <p className="text-sm text-gray-500 mt-1">(Email & TEAMS)</p>
                      </div>
                    </div>
                  </div>

                  {/* Branch Office */}
                  <div className="pt-4 border-t border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Branch Office</h3>
                    <div className="flex items-start mb-4">
                      <div className="flex-shrink-0 bg-primary/10 p-3 rounded-lg">
                        <FaMapMarkerAlt className="h-6 w-6 text-primary" />
                      </div>
                      <div className="ml-4">
                        <p className="text-gray-600">London, England, United Kingdom</p>
                      </div>
                    </div>

                    <div className="flex items-start mb-4">
                      <div className="flex-shrink-0 bg-primary/10 p-3 rounded-lg">
                        <FaWhatsapp className="h-6 w-6 text-primary" />
                      </div>
                      <div className="ml-4">
                        <p className="text-gray-600">
                          <a href="https://wa.me/447506725258" className="hover:text-primary transition-colors">
                            +44 7506 725258 (WhatsApp Messages only)
                          </a>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="flex-shrink-0 bg-primary/10 p-3 rounded-lg">
                        <FaEnvelope className="h-6 w-6 text-primary" />
                      </div>
                      <div className="ml-4">
                        <p className="text-gray-600">
                          <a href="mailto:heritagehomesproperties445@gmail.com" className="hover:text-primary transition-colors">
                            heritagehomesproperties445@gmail.com
                          </a>
                        </p>
                        <p className="text-sm text-gray-500 mt-1">(Email & TEAMS)</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-gray-200">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Follow Us</h3>
                  <div className="flex space-x-4">
                    <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                      <FaFacebook className="h-6 w-6" />
                    </a>
                    <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                      <FaTwitter className="h-6 w-6" />
                    </a>
                    <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                      <FaInstagram className="h-6 w-6" />
                    </a>
                    <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                      <FaLinkedin className="h-6 w-6" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Office Hours */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="p-8">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Office Hours</h3>
                <div className="space-y-3">
                  {[
                    { day: 'Monday - Friday', hours: '9:00 AM - 6:00 PM' },
                    { day: 'Saturday', hours: '10:00 AM - 4:00 PM' },
                    { day: 'Sunday', hours: 'Closed' }
                  ].map((item, index) => (
                    <div key={index} className="flex justify-between">
                      <span className="text-gray-600">{item.day}</span>
                      <span className="text-gray-900 font-medium">{item.hours}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Map Section */}
      <div className="h-96 w-full bg-gray-200">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3445.325389357981!2d-97.746968924369!3d30.26721997479811!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8644b50a48079e3b%3A0x1e9c495f115a3f9d!2s123%20Real%20Estate%20Ave%2C%20Austin%2C%20TX%2078701!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          title="Heritage Home Properties Location"
        ></iframe>
      </div>
    </div>
  );
};

export default Contact;