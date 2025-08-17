import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiHome, FiMapPin, FiLayers, FiDollarSign } from 'react-icons/fi';

const HomeValuationTool = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    address: '',
    propertyType: 'Single Family',
    bedrooms: 3,
    bathrooms: 2,
    sqft: 2000
  });
  const [valuation, setValuation] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate AI processing delay
    setTimeout(() => {
      setValuation({
        estimate: `$${(Math.random() * 500000 + 300000).toLocaleString('en-US', { maximumFractionDigits: 0 })}`,
        confidence: Math.floor(Math.random() * 20) + 80, // 80-99%
        comparable: Math.floor(Math.random() * 5) + 3 // 3-7
      });
      setStep(3);
    }, 1500);
    setStep(2);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Animated Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary-dark">AI-Powered</span> Home Valuation
          </h2>
          <p className="mt-4 max-w-2xl text-xl text-gray-600 mx-auto">
            Get an instant estimate of your home's market value
          </p>
        </motion.div>

        {/* Interactive Valuation Card */}
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            {/* Progress Steps */}
            <div className="flex border-b border-gray-200">
              {[1, 2, 3].map((i) => (
                <button
                  key={i}
                  className={`flex-1 py-4 font-medium ${step >= i ? 'text-primary' : 'text-gray-400'} cursor-pointer`}
                  onClick={() => i < step && setStep(i)}
                >
                  <div className="flex items-center justify-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-2 ${step >= i ? 'bg-primary text-white' : 'bg-gray-100'}`}>
                      {i}
                    </div>
                    {i === 1 && 'Details'}
                    {i === 2 && 'Processing'}
                    {i === 3 && 'Results'}
                  </div>
                </button>
              ))}
            </div>

            <div className="p-8 sm:p-10">
              <AnimatePresence mode="wait">
                {/* Step 1: Form */}
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <form onSubmit={handleSubmit}>
                      <div className="space-y-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Property Address</label>
                          <div className="relative">
                            <FiMapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                            <input
                              type="text"
                              className="pl-10 block w-full rounded-lg border border-gray-300 shadow-sm py-3 px-4 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200 outline-none"
                              placeholder="Enter your address"
                              required
                              value={formData.address}
                              onChange={(e) => setFormData({...formData, address: e.target.value})}
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Property Type</label>
                            <select
                              className="block w-full rounded-lg border border-gray-300 shadow-sm py-3 px-4 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200 outline-none appearance-none bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiAjdjEwMTcyNCIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGNsYXNzPSJsdWNpZGUgbHVjaWRlLWNoZXZyb24tZG93biI+PHBhdGggZD0ibTYgOSA2IDYgNi02Ii8+PC9zdmc+')] bg-no-repeat bg-[center_right_1rem] bg-[length:1.5rem]"
                              value={formData.propertyType}
                              onChange={(e) => setFormData({...formData, propertyType: e.target.value})}
                            >
                              <option>Single Family</option>
                              <option>Condo</option>
                              <option>Townhouse</option>
                              <option>Multi-Family</option>
                            </select>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Bedrooms</label>
                            <input
                              type="number"
                              min="1"
                              className="block w-full rounded-lg border border-gray-300 shadow-sm py-3 px-4 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200 outline-none"
                              value={formData.bedrooms}
                              onChange={(e) => setFormData({...formData, bedrooms: e.target.value})}
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Bathrooms</label>
                            <input
                              type="number"
                              min="1"
                              step="0.5"
                              className="block w-full rounded-lg border border-gray-300 shadow-sm py-3 px-4 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200 outline-none"
                              value={formData.bathrooms}
                              onChange={(e) => setFormData({...formData, bathrooms: e.target.value})}
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Square Feet</label>
                            <div className="relative">
                              <FiLayers className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                              <input
                                type="number"
                                min="500"
                                className="pl-10 block w-full rounded-lg border border-gray-300 shadow-sm py-3 px-4 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200 outline-none"
                                value={formData.sqft}
                                onChange={(e) => setFormData({...formData, sqft: e.target.value})}
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="mt-8">
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          type="submit"
                          className="w-full bg-primary hover:bg-primary-dark text-white py-3 px-6 rounded-lg font-medium transition-colors cursor-pointer shadow-md hover:shadow-lg"
                        >
                          Calculate Value
                        </motion.button>
                      </div>
                    </form>
                  </motion.div>
                )}

                {/* Step 2: Loading Animation */}
                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.3 }}
                    className="text-center py-12"
                  >
                    <div className="mx-auto h-24 w-24 relative mb-6">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                        className="w-full h-full border-4 border-primary border-t-transparent rounded-full"
                      />
                      <FiHome className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-primary text-2xl" />
                    </div>
                    <h3 className="text-xl font-medium text-gray-900">Analyzing Property Data</h3>
                    <p className="mt-2 text-gray-600">Our AI is comparing your home to recent sales in the area...</p>
                    <div className="mt-6 h-1 w-full bg-gray-200 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                        className="h-full bg-primary"
                      />
                    </div>
                  </motion.div>
                )}

                {/* Step 3: Results */}
                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="text-center">
                      <div className="mx-auto h-24 w-24 bg-primary-light rounded-full flex items-center justify-center mb-6">
                        <FiDollarSign className="text-primary text-3xl" />
                      </div>
                      <h3 className="text-xl font-medium text-gray-900">Your Estimated Home Value</h3>
                      <motion.p 
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="mt-4 text-4xl font-bold text-primary"
                      >
                        {valuation.estimate}
                      </motion.p>
                      <p className="mt-2 text-gray-600">Confidence Score: {valuation.confidence}%</p>

                      <div className="mt-8 bg-gray-50 p-6 rounded-lg">
                        <h4 className="font-medium text-gray-900 mb-3">Based on:</h4>
                        <div className="grid grid-cols-3 gap-4">
                          <div className="bg-white p-3 rounded shadow-sm">
                            <div className="text-xs text-gray-500">Comparable Homes</div>
                            <div className="text-lg font-bold">{valuation.comparable}</div>
                          </div>
                          <div className="bg-white p-3 rounded shadow-sm">
                            <div className="text-xs text-gray-500">Local Trends</div>
                            <div className="text-lg font-bold">+5.2%</div>
                          </div>
                          <div className="bg-white p-3 rounded shadow-sm">
                            <div className="text-xs text-gray-500">Market Conditions</div>
                            <div className="text-lg font-bold">Hot</div>
                          </div>
                        </div>
                      </div>

                      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="bg-white border border-primary text-primary py-3 px-6 rounded-lg font-medium transition-colors cursor-pointer shadow-sm hover:shadow-md"
                          onClick={() => setStep(1)}
                        >
                          Recalculate
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="bg-primary hover:bg-primary-dark text-white py-3 px-6 rounded-lg font-medium transition-colors cursor-pointer shadow-md hover:shadow-lg"
                        >
                          Get Full Report (Free)
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-16 flex flex-wrap justify-center gap-8"
        >
          {[
            { text: "Accurate Estimates", icon: "📊" },
            { text: "No Personal Info Required", icon: "🔒" },
            { text: "Instant Results", icon: "⚡" }
          ].map((item, i) => (
            <div key={i} className="flex items-center bg-white px-5 py-3 rounded-full shadow-sm">
              <span className="text-xl mr-2">{item.icon}</span>
              <span className="font-medium text-gray-700">{item.text}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HomeValuationTool;