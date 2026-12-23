import Hero from "../components/home/Hero";
import Features from "../components/home/Features";
import Courses from "../components/home/Courses";
import Products from "../components/home/Products";
import Partners from "../components/home/Partners";
import About from "../components/home/About";
import FAQ from "../components/home/FAQ";
import NewsSection from "../components/home/NewsSection";
import Contact from "../components/home/Contact";
import Carousel from "../components/home/Carousel";
import SocialModal from "../components/common/SocialModal";
import PhotoSection from "../components/home/PhotoSection";
import { LESSON_PHOTOS, RESULT_PHOTOS } from "../components/home/homePhotos";

const HomePage = () => {
  return (
    <>
      <SocialModal/>
      <Hero />
      <Features />
      <PhotoSection
        id="lessons"
        title="Darslarimizdan lavhalar"
        subtitle="Quruq nazariya emas: har darsda qurilma yig'amiz"
        photos={LESSON_PHOTOS}
        soft
      />
      <Courses />
      <Products />
      <Partners />
      <Carousel/>
      <About />
      <PhotoSection
        id="results"
        title="Natijalarimiz"
        subtitle="Sertifikat olgan o'quvchi va o'qituvchilarimiz"
        photos={RESULT_PHOTOS}
      />
      <FAQ />
      <NewsSection preview />
      <Contact />
    </>
  );
};

export default HomePage;

