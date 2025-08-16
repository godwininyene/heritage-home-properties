import { useState } from 'react';
import { FiHome, FiTrendingUp, FiAward, FiMap } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

const NeighborhoodSpotlight = () => {
  const [activeArea, setActiveArea] = useState(0);
  
  const neighborhoods = [
    {
      name: "Coastal Heights",
      stats: {
        avgPrice: "$1.2M",
        growth: "+8.2% YoY",
        inventory: "12 Homes"
      },
      highlights: [
        "Top-rated schools",
        "10 min to beaches",
        "Low crime rate"
      ],
      color: "from-blue-500 to-blue-700"
    },
    {
      name: "Urban Core",
      stats: {
        avgPrice: "$850K",
        growth: "+12.5% YoY",
        inventory: "8 Homes"
      },
      highlights: [
        "Walk Score: 98",
        "New developments",
        "Vibrant nightlife"
      ],
      color: "from-purple-500 to-purple-700"
    },
    {
      name: "Heritage Woods",
      stats: {
        avgPrice: "$1.8M",
        growth: "+5.7% YoY",
        inventory: "5 Homes"
      },
      highlights: [
        "Gated community",
        "Golf course access",
        "5-acre minimum lots"
      ],
      color: "from-emerald-500 to-emerald-700"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Animated Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-extrabold sm:text-5xl bg-clip-text text-transparent bg-gradient-to-r from-primary-light to-primary">
            Neighborhood Spotlight
          </h2>
          <p className="mt-4 max-w-2xl text-xl text-gray-300 mx-auto">
            Discover the hottest markets in your area
          </p>
        </motion.div>

        {/* Interactive Map Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Map Visualization (Placeholder - use a real map library like Leaflet in production) */}
          <div className="lg:col-span-2 h-96 rounded-2xl overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-indigo-600 opacity-30"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <FiMap className="w-32 h-32 text-white opacity-20" />
            </div>
            
            {/* Animated Location Pins */}
            {neighborhoods.map((area, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className={`absolute ${index === 0 ? 'top-1/4 left-1/4' : index === 1 ? 'top-1/2 left-1/2' : 'bottom-1/4 right-1/4'} w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center`}
                onClick={() => setActiveArea(index)}
              >
                <span className={`w-3 h-3 rounded-full bg-gradient-to-br ${area.color}`}></span>
              </motion.button>
            ))}
          </div>

          {/* Neighborhood Stats */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeArea}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className={`p-8 rounded-2xl bg-gradient-to-br ${neighborhoods[activeArea].color} h-96 flex flex-col justify-between`}
            >
              <div>
                <h3 className="text-2xl font-bold mb-2">{neighborhoods[activeArea].name}</h3>
                <div className="flex space-x-4 mb-6">
                  <div className="flex items-center">
                    <FiHome className="mr-2" />
                    <span>{neighborhoods[activeArea].stats.avgPrice}</span>
                  </div>
                  <div className="flex items-center">
                    <FiTrendingUp className="mr-2" />
                    <span>{neighborhoods[activeArea].stats.growth}</span>
                  </div>
                </div>
              </div>

              <ul className="space-y-3">
                {neighborhoods[activeArea].highlights.map((item, i) => (
                  <motion.li 
                    key={i}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center"
                  >
                    <span className="mr-2">✓</span> {item}
                  </motion.li>
                ))}
              </ul>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="mt-6 w-full bg-white text-gray-900 py-3 rounded-lg font-medium"
              >
                View Available Properties
              </motion.button>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Market Trends Graph (Animated Bars) */}
        <div className="bg-gray-800/50 p-8 rounded-2xl">
          <h3 className="text-xl font-bold mb-6 flex items-center">
            <FiTrendingUp className="mr-2 text-primary" /> 
            Local Market Trends
          </h3>
          <div className="h-64 flex items-end space-x-4">
            {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map((month, i) => (
              <motion.div
                key={month}
                initial={{ height: 0 }}
                whileInView={{ height: `${Math.random() * 60 + 20}%` }}
                transition={{ 
                  duration: 0.8,
                  delay: i * 0.1,
                  type: "spring",
                  damping: 6
                }}
                viewport={{ once: true }}
                className={`w-full rounded-t-lg ${i % 2 === 0 ? 'bg-primary' : 'bg-primary-light'}`}
                style={{ height: `${Math.random() * 60 + 20}%` }}
              >
                <div className="text-center mt-2 text-xs">{month}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default NeighborhoodSpotlight;