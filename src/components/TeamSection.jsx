import { motion } from 'framer-motion';
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram } from 'react-icons/fa';

const TeamSection = ({bg='bg-white'}) => {
  const agents = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Lead Realtor",
      experience: "12 years",
      specialty: "Luxury Homes",
      bio: "Top 1% agent in the state with over $500M in closed transactions.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      sales: "287 homes sold"
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Broker Associate",
      experience: "8 years",
      specialty: "Investment Properties",
      bio: "Commercial real estate expert with REIT connections.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      sales: "192 homes sold"
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      role: "Realtor",
      experience: "5 years",
      specialty: "First-Time Buyers",
      bio: "Patient guide through the entire homebuying journey.",
      image: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      sales: "118 homes sold"
    },
    {
      id: 4,
      name: "David Wilson",
      role: "Senior Broker",
      experience: "20 years",
      specialty: "Land Development",
      bio: "Former city planner with zoning expertise.",
      image: "https://images.unsplash.com/photo-1545167622-3a6ac756afa4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      sales: "420 homes sold"
    }
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section className={`py-20 ${bg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Animated Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
            Meet <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary-dark">Our Team</span>
          </h2>
          <p className="mt-4 max-w-2xl text-xl text-gray-600 mx-auto">
            The most trusted names in real estate
          </p>
        </motion.div>

        {/* Team Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {agents.map((agent) => (
            <motion.div
              key={agent.id}
              variants={item}
              whileHover={{ y: -10 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl"
            >
              {/* Agent Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  className="w-full h-full object-cover"
                  src={agent.image}
                  alt={agent.name}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <h3 className="text-2xl font-bold text-white">{agent.name}</h3>
                  <p className="text-primary-light">{agent.role}</p>
                </div>
              </div>

              {/* Agent Info */}
              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                    {agent.experience} experience
                  </span>
                  <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                    {agent.specialty}
                  </span>
                  <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                    {agent.sales}
                  </span>
                </div>

                <p className="text-gray-600 mb-6">{agent.bio}</p>

                {/* Social Links */}
                <div className="flex space-x-4">
                  <motion.a
                    whileHover={{ y: -2 }}
                    href="#"
                    className="text-gray-400 hover:text-primary transition-colors"
                  >
                    <FaFacebook className="w-5 h-5" />
                  </motion.a>
                  <motion.a
                    whileHover={{ y: -2 }}
                    href="#"
                    className="text-gray-400 hover:text-primary transition-colors"
                  >
                    <FaTwitter className="w-5 h-5" />
                  </motion.a>
                  <motion.a
                    whileHover={{ y: -2 }}
                    href="#"
                    className="text-gray-400 hover:text-primary transition-colors"
                  >
                    <FaLinkedin className="w-5 h-5" />
                  </motion.a>
                  <motion.a
                    whileHover={{ y: -2 }}
                    href="#"
                    className="text-gray-400 hover:text-primary transition-colors"
                  >
                    <FaInstagram className="w-5 h-5" />
                  </motion.a>
                </div>

                {/* Contact Button */}
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="cursor-pointer mt-6 w-full bg-primary hover:bg-primary-dark text-white py-2 px-4 rounded-md transition-colors"
                >
                 <motion.a href='#'> Contact {agent.name.split(' ')[0]}</motion.a>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-primary/5 to-primary-dark/5 p-8 rounded-2xl">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Join Our Award-Winning Team</h3>
            <p className="text-gray-600 max-w-2xl mx-auto mb-6">
              We're always looking for talented real estate professionals to join our growing family.
            </p>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-gray-800 hover:bg-gray-900 transition-colors"
            >
              Career Opportunities
              <svg className="ml-3 -mr-1 h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TeamSection;