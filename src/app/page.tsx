import Hero from "@/components/Hero";
import Introduction from "@/components/Introduction";
import Gallery from "@/components/Gallery";
import TraditionalBeauty from "@/components/TraditionalBeauty";
import VideoSection from "@/components/VideoSection";
import Timeline from "@/components/Timeline";
import CarouselSection from "@/components/CarouselSection";
import Quotes from "@/components/Quotes";
import DetailsCards from "@/components/DetailsCards";
import FilteredGallery from "@/components/FilteredGallery";

export default function Home() {
  return (
    <>
      <Hero />
      <Introduction />
      <Gallery />
      <TraditionalBeauty />
      <VideoSection />
      <Timeline />
      <CarouselSection />
      <Quotes />
      <DetailsCards />
      <FilteredGallery />
    </>
  );
}
