import Categories from "../components/Home/Categories/Categories";
import Hero from "../components/Home/Hero/Home";
import TrustBar from "../components/Home/Trushbar/Trushbar";
import Products from "../components/Home/Products/Products";
import Promo from "../components/Home/Promo/Promo";
import HowItWorks from "../components/Home/Howitworks/Howitworks";
import AboutSnippet from "../components/Home/Aboutsnippet/AboutSnippet";
import Testimonials from "../components/Home/Testimonials/Testimonials";
import InstagramFeed from "../components/Home/Instagramfeed/Instagramfeed";
import Newsletter from "../components/Home/Newsletter/NewSletter";
import BestSellers from "../components/Home/Bestsellers/Bestsellers";


export default function Home() {
  return (
    <div>
      <Hero />
      <TrustBar />
      <Categories />
      <Products />
      <Promo />
      <HowItWorks />
      <AboutSnippet />
      <Testimonials />
      <BestSellers />
      <InstagramFeed />
      <Newsletter />
    </div>
  );
}
