import { useParams } from "react-router-dom";
import { properties } from '../data';
import PropertyDescription from './../components/PropertyDescription'
import PropertyGallery from './../components/PropertyGallery'
import PropertyHeader from './../components/PropertyHeader'
import ContactForm from './../components/ContactForm'
import SimilarListing from '../components/SimilarListing'
import QuickFacts from './../components/QuickFacts'

const PropertyDetail = () => {
  const { id } = useParams();
  const property = properties.find(p => p.id === parseInt(id));

  if (!property) {
    return <div className="text-center py-20">Property not found</div>;
  }

  return (
    <div className="bg-white">
      <PropertyGallery 
        images={property.images} 
        coverImage={property.coverImage} 
        category={property.category} 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <PropertyHeader 
              title={property.title} 
              location={property.location} 
              price={property.price} 
            />
            
            <QuickFacts 
              bedrooms={property.bedrooms}
              bathrooms={property.bathrooms}
              sqft={property.sqft}
              type={property.type}
            />
            
            <PropertyDescription 
              description={property.description} 
              features={property.features} 
            />
          </div>

          {/* Sidebar */}
          <div>
            <ContactForm features={property.features} />
          </div>
        </div>
      </div>

      <SimilarListing currentPropertyId={property.id} />
    </div>
  );
};

export default PropertyDetail;