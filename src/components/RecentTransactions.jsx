import { FiHome, FiDollarSign, FiMapPin, FiCalendar } from 'react-icons/fi';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const RecentTransactions = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  const transactions = [
    {
      id: 1,
      address: "124 Oceanview Drive",
      area: "Malibu, CA",
      price: "$2,450,000",
      type: "Luxury Villa",
      bedrooms: 5,
      date: "Closed May 2025",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 2,
      address: "88 Urban Loft Ave",
      area: "New York, NY",
      price: "$1,275,000",
      type: "Penthouse",
      bedrooms: 2,
      date: "Closed June 2025",
      image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 3,
      address: "456 Heritage Lane",
      area: "Austin, TX",
      price: "$875,000",
      type: "Family Home",
      bedrooms: 4,
      date: "Closed July 2025",
      image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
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
            Recent Transactions
          </h2>
          <p className="mt-4 max-w-2xl text-xl text-gray-600 mx-auto">
            Our latest successfully closed properties
          </p>
        </div>

        {/* Transactions Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {transactions.map((transaction, index) => (
            <div
              key={transaction.id}
              className="relative overflow-hidden rounded-xl shadow-lg bg-white"
              data-aos="fade-in"
              data-aos-delay={index * 100}
              onMouseEnter={() => setHoveredCard(transaction.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Property Image */}
              <div className="h-48 overflow-hidden">
                <img
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  src={transaction.image}
                  alt={transaction.address}
                />
              </div>

              {/* Price Reveal Overlay */}
              <div className={`absolute top-0 left-0 w-full h-48 bg-primary/90 flex items-center justify-center transition-opacity duration-300 ${hoveredCard === transaction.id ? 'opacity-100' : 'opacity-0'}`}>
                <div className="text-center p-4">
                  <FiDollarSign className="mx-auto h-10 w-10 text-white" />
                  <p className="mt-2 text-2xl font-bold text-white">{transaction.price}</p>
                  <p className="text-primary-light">Sold Price</p>
                </div>
              </div>

              {/* Property Details */}
              <div className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{transaction.address}</h3>
                    <p className="flex items-center text-gray-600 mt-1">
                      <FiMapPin className="mr-1 text-primary" /> {transaction.area}
                    </p>
                  </div>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary-light text-primary">
                    {transaction.type}
                  </span>
                </div>

                <div className="mt-4 flex justify-between border-t border-gray-100 pt-4">
                  <div className="flex items-center text-gray-600">
                    <FiHome className="mr-1 text-primary" />
                    <span>{transaction.bedrooms} Beds</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <FiCalendar className="mr-1 text-primary" />
                    <span>{transaction.date}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div 
          className="mt-16 text-center"
          data-aos="zoom-in"
          data-aos-delay="300"
        >
          <Link className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary hover:bg-primary-dark transition-colors duration-300">
            View All Transactions
            <svg className="ml-3 -mr-1 h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default RecentTransactions;