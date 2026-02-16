import Navbar from "../components/Navbar";
// import Hero from "../components/Hero";
// import Services from "../components/Services";
import RequestQuote from "../components/RequestQuote";
import WhyOrcinus from "../components/WhyOrcinus";
import ProductRange from "../components/ProductRange";
import AboutUs from "../components/AboutUs";
import WelcomeSection from "../components/WelcomeSection";
// import Products from "../components/Products";
import Footer from "../components/Footer";
import ScrollReveal from "../components/ScrollReveal";
// import ScrollReveal from "@/components/ScrollReveal";


export default function Home() {
  return (
    <>
    <ScrollReveal>
      <Navbar />
      {/* <Hero /> */}
      {/* <Services /> */}
      {/* <Products /> */}
      <WelcomeSection />
      <AboutUs />
      <ProductRange />
      <WhyOrcinus />
      <RequestQuote />
      <Footer />
      </ScrollReveal>
    </>
  );
}
