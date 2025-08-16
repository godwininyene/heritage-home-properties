import FeaturedProperties from "../components/FeaturedProperties";
import Hero from "../components/Hero";
import HomeValuationTool from "../components/HomeValuationTool ";
import NeighborhoodSpotlight from "../components/NeighborhoodSpotlight";
import RecentTransactions from "../components/RecentTransactions";
import Services from "../components/Services";
import Testimonials from "../components/Testimonials";
import TeamSection from '../components/TeamSection'

const Home = ()=>{
    return(
        <div className="">
            <Hero />
            <FeaturedProperties />
            <Services />
            <Testimonials />
            <RecentTransactions />
            <NeighborhoodSpotlight />
            <HomeValuationTool />
            <TeamSection />
        </div>
    )
}

export default Home;