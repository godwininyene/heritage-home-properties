import { motion } from 'framer-motion';
import { FaPhone, FaEnvelope, FaLinkedin } from 'react-icons/fa';
import { FiChevronRight } from 'react-icons/fi';
import { useState } from 'react';

const TeamMemberCard = ({ 
  name, 
  role, 
  experience, 
  specialty, 
  image, 
  bio,
  phone,
  email,
  linkedin 
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-lg"
    >
      {/* Image Section */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
          <h3 className="text-xl font-bold text-white">{name}</h3>
          <p className="text-primary-light">{role}</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        {/* Quick Stats */}
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
            {experience} experience
          </span>
          <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
            {specialty}
          </span>
        </div>

        {/* Bio (truncated unless expanded) */}
        <div className="mb-4">
          <p className={`text-gray-600 ${isExpanded ? '' : 'line-clamp-3'}`}>
            {bio || `${name} is a dedicated real estate professional with expertise in ${specialty.toLowerCase()}.`}
          </p>
        </div>

        {/* Expand Button */}
        <button 
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center text-primary font-medium mb-6"
        >
          {isExpanded ? 'Show less' : 'Read more'} 
          <FiChevronRight className={`ml-1 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
        </button>

        {/* Contact Links */}
        <div className="border-t border-gray-100 pt-4">
          <div className="flex space-x-4">
            {phone && (
              <a 
                href={`tel:${phone}`}
                className="text-gray-500 hover:text-primary transition-colors"
                aria-label={`Call ${name}`}
              >
                <FaPhone className="w-5 h-5" />
              </a>
            )}
            {email && (
              <a 
                href={`mailto:${email}`}
                className="text-gray-500 hover:text-primary transition-colors"
                aria-label={`Email ${name}`}
              >
                <FaEnvelope className="w-5 h-5" />
              </a>
            )}
            {linkedin && (
              <a 
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-primary transition-colors"
                aria-label={`${name}'s LinkedIn`}
              >
                <FaLinkedin className="w-5 h-5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default TeamMemberCard;