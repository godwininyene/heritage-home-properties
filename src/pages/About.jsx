import { FaHome, FaHandshake, FaChartLine, FaHeart } from 'react-icons/fa';
import { motion } from 'framer-motion';
import TeamMemberCard from '../components/TeamMemberCard'; 
import TeamSection from '../components/TeamSection';
import Testimonials from '../components/Testimonials';

const About= () => {
  const stats = [
    { value: '15+', label: 'Years Experience' },
    { value: '500+', label: 'Homes Sold' },
    { value: '98%', label: 'Client Satisfaction' },
    { value: '$1.2B', label: 'Total Volume' }
  ];

  const testimonials = [
    {
      quote: "Heritage Home Properties found us a home in just 3 weeks after we'd been searching for months!",
      author: "The Johnson Family",
      role: "Homebuyers in The Bronx"
    },
    // Add 2-3 more testimonials
  ];

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative h-96 bg-gradient-to-r from-primary-dark to-primary">
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-bold mb-4"
            >
              Our Story. Your Home.
            </motion.h1>
            <p className="text-xl max-w-2xl mx-auto">
              Connecting families with exceptional properties since 2008.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Building Legacies, One Home at a Time</h2>
            <p className="text-gray-600 mb-4">
              Founded in 2008 by [Founder's Name], Heritage Home Properties began with a simple mission: 
              to make real estate transactions transparent, personalized, and rewarding for our clients.
            </p>
            <p className="text-gray-600">
              Today, we're the most trusted boutique agency in The Bronx, known for our deep local expertise 
              and commitment to exceptional service.
            </p>
          </motion.div>
          <div className="bg-gray-100 rounded-xl overflow-hidden h-80">
            {/* Replace with your founder/team photo */}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-6"
              >
                <p className="text-4xl font-bold text-primary mb-2">{stat.value}</p>
                <p className="text-gray-600">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Why Heritage Home Properties?</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: <FaHome className="text-3xl mb-4 text-primary" />, title: "Local Experts", text: "Born and raised in The Bronx, we know every neighborhood intimately." },
            { icon: <FaHandshake className="text-3xl mb-4 text-primary" />, title: "Trusted Guidance", text: "We advocate for your best interests at every step." },
            { icon: <FaChartLine className="text-3xl mb-4 text-primary" />, title: "Data-Driven", text: "Our pricing strategies maximize your investment." },
            { icon: <FaHeart className="text-3xl mb-4 text-primary" />, title: "Caring Service", text: "We treat every client like family." }
          ].map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow"
            >
              {item.icon}
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <TeamSection bg={'bg-gray-50'}/>

      {/* Testimonials */}
      <Testimonials bg={'bg-white'} headerColor={'text-black'} subcolor='text-primary'/>
     

      {/* CTA */}
      <section className="bg-primary text-white py-20 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-6">Ready to Begin Your Real Estate Journey?</h2>
          <p className="text-xl mb-8">Our team is here to guide you every step of the way.</p>
          <button className="bg-white text-primary px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition-colors">
            Contact Us Today
          </button>
        </div>
      </section>
    </div>
  );
};

export default About;