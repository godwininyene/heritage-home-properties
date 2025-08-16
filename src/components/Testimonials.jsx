import { FaQuoteLeft, FaStar } from 'react-icons/fa';

const Testimonials = ({bg='bg-primary-dark', headerColor, subcolor='text-primary-light '}) => {
  const testimonials = [
    {
      quote: "Heritage Home Properties found us the perfect family home in record time. Their attention to detail was incredible!",
      author: "Sarah & Michael Johnson",
      location: "Austin, TX",
      rating: 5,
      animation: "fade-right"
    },
    {
      quote: "As first-time buyers, we were nervous, but our agent guided us through every step. Couldn't be happier with our new condo!",
      author: "David Chen",
      location: "New York, NY",
      rating: 5,
      animation: "fade-up"
    },
    {
      quote: "Sold our home for 15% above asking price thanks to their marketing strategy. These professionals deliver results!",
      author: "The Williams Family",
      location: "Malibu, CA",
      rating: 5,
      animation: "fade-left"
    }
  ];

  return (
    <section className={`py-20 ${bg} text-white`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div 
          className="text-center mb-16"
          data-aos="fade-down"
        >
          <h2 className={`text-3xl font-extrabold sm:text-4xl ${headerColor}`}>
            What Our Clients Say
          </h2>
          <p className={`mt-4 max-w-2xl text-xl ${subcolor} mx-auto`}>
            Trusted by hundreds of happy homeowners
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white text-gray-800 p-8 rounded-xl shadow-lg"
              data-aos={testimonial.animation}
              data-aos-delay={index * 100}
            >
              <FaQuoteLeft className="text-primary text-3xl mb-4 opacity-25" />
              <p className="text-lg italic mb-6">{testimonial.quote}</p>
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <FaStar 
                    key={i} 
                    className={`${i < testimonial.rating ? 'text-yellow-400' : 'text-gray-300'} w-5 h-5`} 
                  />
                ))}
              </div>
              <p className="font-bold">{testimonial.author}</p>
              <p className="text-primary">{testimonial.location}</p>
            </div>
          ))}
        </div>

        {/* Trust Indicators */}
        <div 
          className="mt-16 pt-8 border-t border-primary-light/20"
          data-aos="fade-in"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "98%", label: "Client Satisfaction" },
              { value: "24h", label: "Avg. Response Time" },
              { value: "15+", label: "Years Experience" },
              { value: "500+", label: "Homes Sold" }
            ].map((item, index) => (
              <div key={index}>
                <p className={`text-4xl font-bold ${subcolor}`}>{item.value}</p>
                <p className="mt-2 text-sm uppercase tracking-wider text-primary-light/80">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;