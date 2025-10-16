import { useRef } from "react";
import Hero from "@/components/Hero";
import LocationForm from "@/components/LocationForm";
import FoodieForm from "@/components/FoodieForm";
import AdvertiserForm from "@/components/AdvertiserForm";
import Footer from "@/components/Footer";

export default function Home() {
  const locationRef = useRef<HTMLDivElement>(null);
  const foodieRef = useRef<HTMLDivElement>(null);

  const scrollToLocation = () => {
    locationRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToFoodie = () => {
    foodieRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div>
      <Hero onScrollToLocation={scrollToLocation} onScrollToFoodie={scrollToFoodie} />
      <div ref={locationRef}>
        <LocationForm />
      </div>
      <div ref={foodieRef}>
        <FoodieForm />
      </div>
      <AdvertiserForm />
      <Footer />
    </div>
  );
}
