import MarqueeModule from "react-fast-marquee";
import Pattern from "../assets/images/patternWide.png";
import HeroSection from "../components/HeroSection";
import Products from "../components/Products";
import Features from "../components/Features";
const Home = () => {
  const Marquee = MarqueeModule.default;

  return (
    <div>
      <HeroSection />
      <Marquee autoFill speed={30}>
        <img src={Pattern} alt="Pattern" style={{ height: "120px" }} />
      </Marquee>
      <Products />
         <Marquee autoFill speed={30}>
        <img src={Pattern} alt="Pattern" style={{ height: "120px" }} />
      </Marquee>
      <Features/>
         <Marquee autoFill speed={30}>
        <img src={Pattern} alt="Pattern" style={{ height: "120px" }} />
      </Marquee>
    </div>
  );
};

export default Home;
