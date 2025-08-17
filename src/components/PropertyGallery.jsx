import { useState } from 'react';
import { FiChevronRight, FiChevronLeft } from 'react-icons/fi';

const PropertyGallery = ({ images, coverImage, category }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  return (
    <>
      {/* Main Image */}
      <div className="relative h-96 overflow-hidden">
        <img
          src={images?.[currentImageIndex] || coverImage}
          alt={`Property image ${currentImageIndex + 1}`}
          className="w-full h-full object-cover transition-opacity duration-300"
        />
        
        {/* Navigation Arrows */}
        <button 
          onClick={prevImage}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full shadow-md z-10"
          aria-label="Previous image"
        >
          <FiChevronLeft className="w-6 h-6" />
        </button>
        <button 
          onClick={nextImage}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full shadow-md z-10"
          aria-label="Next image"
        >
          <FiChevronRight className="w-6 h-6" />
        </button>
        
        {/* Image Counter */}
        <div className="absolute bottom-4 right-4 bg-black/50 text-white px-2 py-1 rounded text-sm z-10">
          {currentImageIndex + 1} / {images.length}
        </div>
        
        {/* Category Badge */}
        <div className="absolute bottom-4 left-4 z-10">
          <span className="bg-primary text-white text-sm font-bold px-3 py-1 rounded-full">
            {category}
          </span>
        </div>
      </div>

      {/* Thumbnail Gallery */}
      <div className="bg-gray-50 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-2 overflow-x-auto pb-2">
            {images.map((image, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`flex-shrink-0 w-20 h-16 rounded-md overflow-hidden border-2 transition-all ${currentImageIndex === index ? 'border-primary scale-105' : 'border-transparent hover:border-gray-300'}`}
                aria-label={`View image ${index + 1}`}
              >
                <img
                  src={image}
                  alt={`Thumbnail ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default PropertyGallery;