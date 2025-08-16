import { FaHome, FaSearchDollar, FaHandshake, FaClipboardCheck } from 'react-icons/fa';

const Services = () => {
  const services = [
    {
      icon: <FaHome className="w-12 h-12 text-primary" />,
      title: "Property Sales",
      description: "Full-service representation for buyers and sellers with our expert negotiation team.",
      animation: "fade-up"
    },
    {
      icon: <FaSearchDollar className="w-12 h-12 text-primary" />,
      title: "Property Valuation",
      description: "Accurate market assessments to help you make informed financial decisions.",
      animation: "fade-up",
      delay: 100
    },
    {
      icon: <FaHandshake className="w-12 h-12 text-primary" />,
      title: "Investment Consulting",
      description: "Strategic advice for building and managing your real estate portfolio.",
      animation: "fade-up",
      delay: 200
    },
    {
      icon: <FaClipboardCheck className="w-12 h-12 text-primary" />,
      title: "Closing Services",
      description: "Streamlined transaction management from contract to closing.",
      animation: "fade-up",
      delay: 300
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div 
          className="text-center mb-16"
          data-aos="fade-down"
        >
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Our Comprehensive Services
          </h2>
          <p className="mt-4 max-w-2xl text-xl text-gray-600 mx-auto">
            End-to-end real estate solutions tailored to your needs
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300"
              data-aos={service.animation}
              data-aos-delay={service.delay || 0}
            >
              <div className="flex justify-center mb-6">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-center mb-3 text-gray-900">
                {service.title}
              </h3>
              <p className="text-gray-600 text-center">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div 
          className="mt-16 text-center"
          data-aos="zoom-in"
          data-aos-delay="400"
        >
          <button className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary hover:bg-primary-dark transition-colors duration-300">
            Get Started Today
            <svg className="ml-3 -mr-1 h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;