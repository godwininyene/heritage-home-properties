import { useState } from 'react';
import { FiHome, FiAward, FiHeart,FiChevronLeft,FiChevronRight,FiMapPin } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Hero = () => {
  const featuredProperties = [
    {
      id: 1,
      title: "Luxury Waterfront Villa",
      price: "$1,250,000",
      location: "Malibu, CA",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 2,
      title: "Modern Downtown Condo",
      price: "$675,000",
      location: "New York, NY",
      image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 3,
      title: "Suburban Family Home",
      price: "$425,000",
      location: "Austin, TX",
      image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
  ];

  const [currentProperty, setCurrentProperty] = useState(0);

  const nextProperty = () => {
    setCurrentProperty((prev) => 
      prev === featuredProperties.length - 1 ? 0 : prev + 1
    );
  };

  const prevProperty = () => {
    setCurrentProperty((prev) => 
      prev === 0 ? featuredProperties.length - 1 : prev - 1
    );
  };

  return (
    <section className="relative bg-gray-900 text-white">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img
          className="w-full h-full object-cover opacity-50"
          src={featuredProperties[currentProperty].image}
          alt={featuredProperties[currentProperty].title}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/70 to-transparent"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl mb-6"
          >
           Find Your Dream Home With Us
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-6 max-w-lg mx-auto text-xl text-gray-300"
          >
            Heritage Home Properties connects you with the finest homes in your desired location.
            Trusted by thousands of happy homeowners.
          </motion.p>
        </div>

        {/* Property Showcase */}
        <motion.div 
          key={currentProperty}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto bg-white/10 backdrop-blur-md rounded-xl overflow-hidden shadow-2xl"
        >
          <div className="relative h-96">
            <img
              className="w-full h-full object-cover"
              src={featuredProperties[currentProperty].image}
              alt={featuredProperties[currentProperty].title}
            />
            
            {/* Navigation Arrows */}
            <button 
              onClick={prevProperty}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg"
              aria-label="Previous property"
            >
              <FiChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={nextProperty}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg"
              aria-label="Next property"
            >
              <FiChevronRight className="w-5 h-5" />
            </button>
            
            {/* Property Info Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 via-black/50 to-transparent">
              <h2 className="text-2xl font-bold text-white">
                {featuredProperties[currentProperty].title}
              </h2>
              <div className="flex justify-between items-center mt-2">
                <p className="text-primary-light flex items-center">
                  <FiMapPin className="mr-1" />
                  {featuredProperties[currentProperty].location}
                </p>
                <p className="text-xl font-semibold text-white">
                  {featuredProperties[currentProperty].price}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Trust Indicators */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: <FiHome className="w-8 h-8 text-primary mx-auto" />,
              title: "Local Expertise",
              description: "Deep knowledge of neighborhood markets"
            },
            {
              icon: <FiAward className="w-8 h-8 text-primary mx-auto" />,
              title: "Award-Winning",
              description: "Recognized for exceptional service"
            },
            {
              icon: <FiHeart className="w-8 h-8 text-primary mx-auto" />,
              title: "Client-First",
              description: "Your needs guide every decision"
            }
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white/5 backdrop-blur-sm p-6 rounded-xl border border-white/10 text-center"
            >
              <div className="mb-4">{item.icon}</div>
              <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
              <p className="text-gray-300">{item.description}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-16 text-center"
        >
          <Link to='properties' className="inline-flex items-center px-8 py-4 border border-transparent text-lg font-medium rounded-md text-white bg-primary hover:bg-primary-dark transition-colors">
            Browse All Properties
            <svg className="ml-3 -mr-1 h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;