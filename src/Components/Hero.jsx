import { Parallax } from "react-parallax";
import { useEffect, useRef, useState } from "react";
import bg from "../assets/bg.jpeg";

export default function Hero() {
  const slides = [
    "/proflie.jpg",
    "/logo.jpg",
    "/proflie.jpg",
    "/logo.jpg",
    "/proflie.jpg",
  ];

  const [index, setIndex] = useState(0);
  const autoSlideRef = useRef(null);
  const startX = useRef(0);

  const showNext = () => setIndex((prev) => (prev + 1) % slides.length);
  const showPrev = () =>
    setIndex((prev) => (prev - 1 + slides.length) % slides.length);

  const startAutoSlide = () => {
    stopAutoSlide();
    autoSlideRef.current = setInterval(showNext, 3000);
  };

  const stopAutoSlide = () => {
    if (autoSlideRef.current) clearInterval(autoSlideRef.current);
  };

  useEffect(() => {
    startAutoSlide();
    return stopAutoSlide; // cleanup
  }, []);

  // Swipe Support
  const handleTouchStart = (e) => {
    startX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    const endX = e.changedTouches[0].clientX;
    if (startX.current - endX > 50) {
      showNext();
      startAutoSlide();
    } else if (endX - startX.current > 50) {
      showPrev();
      startAutoSlide();
    }
  };

  return (
    <section className="mt-16">
      {/* HERO TEXT OVER PARALLAX BG */}
      <Parallax
        className="w-[80vw] mx-auto"
        bgImage={bg}
        strength={300}
        bgImageStyle={{ objectFit: "cover" }}
      >
        {/* SLIDE */}
        <section
          className="flex justify-center my-8"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="relative w-[40vw] max-w-[500px] h-[400px] overflow-hidden rounded-lg shadow-lg bg-black/30">
            {/* Slides */}
            {slides.map((src, i) => (
              <div
                key={i}
                className={`slide absolute inset-0 transition-opacity duration-700 ease-in-out ${
                  i === index ? "opacity-100" : "opacity-0"
                }`}
              >
                <img
                  src={src}
                  alt={`Slide ${i + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}

            {/* Prev/Next buttons */}
            <button
              onClick={() => {
                showPrev();
                startAutoSlide();
              }}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-gray-800 text-white px-3 py-2 rounded-full hover:bg-gray-700"
            >
              &#10094;
            </button>
            <button
              onClick={() => {
                showNext();
                startAutoSlide();
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-gray-800 text-white px-3 py-2 rounded-full hover:bg-gray-700"
            >
              &#10095;
            </button>
          </div>
        </section>

        {/* FEATURES */}
        <section className="text-white w-full">
          <h2 className="text-3xl font-bold text-center mb-6">
            Why Choose US?
          </h2>
          <section className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center my-8 px-4 sm:px-8 lg:px-32">
            <div className="p-6 bg-white/20 rounded-lg shadow transition transform hover:text-black hover:scale-105 hover:shadow-lg hover:shadow-blue-400">
              <h3 className="text-lg font-bold">
                <i className="fa-solid fa-magnifying-glass"></i> Easy Search
              </h3>
              <p>Find books by title, author, or semester in seconds.</p>
            </div>
            <div className="p-6 bg-white/20 rounded-lg shadow transition transform hover:text-black hover:scale-105 hover:shadow-lg hover:shadow-green-400">
              <h3 className="text-lg font-bold">
                <i className="fa-solid fa-arrows-rotate"></i> Student Exchange
              </h3>
              <p>Buy or sell books with other students easily.</p>
            </div>
            <div className="p-6 bg-white/20 rounded-lg shadow transition transform hover:text-black hover:scale-105 hover:shadow-lg hover:shadow-purple-400">
              <h3 className="text-lg font-bold">
                <i className="fa-solid fa-book"></i> E-Books
              </h3>
              <p>Read anytime, anywhere with online access.</p>
            </div>
          </section>
        </section>
      </Parallax>
    </section>
  );
}
